import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";
import { supabaseAdmin } from "@/integrations/supabase/client.server";
import { PUBLIC_PHONE } from "@/lib/public-phone";

const schema = z.object({
  full_name: z.string().trim().min(2).max(100),
  phone: z.string().trim().min(7).max(30),
  email: z.string().trim().email().max(255),
  city: z.string().trim().min(2).max(100),
  postal_code: z.string().trim().max(10).optional().nullable(),
  service_type: z.string().min(1).max(100),
  spa_brand: z.string().trim().max(80).optional().nullable(),
  spa_model: z.string().trim().max(80).optional().nullable(),
  problem_description: z.string().trim().max(1500).optional().nullable(),
  urgency: z.string().max(50).optional().nullable(),
  preferred_date: z.string().optional().nullable(),
  source_url: z.string().max(500).optional().nullable(),
});

export const Route = createFileRoute("/api/public/service-request")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        let body: unknown;
        try {
          body = await request.json();
        } catch {
          return Response.json({ error: "Invalid JSON" }, { status: 400 });
        }
        const parsed = schema.safeParse(body);
        if (!parsed.success) {
          return Response.json(
            { error: "Validation", issues: parsed.error.issues },
            { status: 400 },
          );
        }
        const data = parsed.data;
        const { consumePublicRateLimit } = await import("@/lib/public-security.server");
        const allowed = await consumePublicRateLimit(
          "service_request",
          8,
          15 * 60,
          data.email.toLowerCase(),
        );
        if (!allowed) {
          return Response.json(
            { error: "Trop de demandes. Réessayez plus tard." },
            { status: 429 },
          );
        }
        const payload = {
          ...data,
          preferred_date: data.preferred_date || null,
        };
        const { data: inserted, error } = await supabaseAdmin
          .from("service_requests")
          .insert(payload)
          .select("id")
          .single();
        if (error) {
          console.error("service_requests insert error", error);
          return Response.json({ error: "DB error" }, { status: 500 });
        }
        const id = inserted?.id as string | undefined;
        if (id) {
          const { appendBusinessEvent } = await import("@/lib/business-events.server");
          await appendBusinessEvent({
            entityType: "service_request",
            entityId: id,
            eventType: "service_request.created",
            actorType: "customer",
            payload: {
              city: data.city,
              serviceType: data.service_type,
              spaBrand: data.spa_brand ?? null,
              urgency: data.urgency ?? null,
            },
          });
        }

        // Best-effort email dispatch — succeeds silently if email infra not yet configured.
        try {
          await dispatchEmails({ id, ...data });
        } catch (e) {
          console.error("Email dispatch failed (non-blocking)", e);
          if (id) {
            const message = e instanceof Error ? e.message : String(e);
            await supabaseAdmin.from("automation_tasks" as any).upsert(
              {
                task_type: "service_request_delivery",
                idempotency_key: `service-request-delivery:${id}`,
                status: "needs_delivery",
                instruction: "Notifier l'équipe et confirmer la réception de la demande client.",
                input: {
                  serviceRequestId: id,
                  customerName: data.full_name,
                  customerEmail: data.email,
                  customerPhone: data.phone,
                  city: data.city,
                  serviceType: data.service_type,
                },
                error_message: message.slice(0, 2000),
              } as any,
              { onConflict: "idempotency_key", ignoreDuplicates: false },
            );
            const { appendBusinessEvent } = await import("@/lib/business-events.server");
            await appendBusinessEvent({
              entityType: "service_request",
              entityId: id,
              eventType: "service_request.notification_pending",
              actorType: "system",
              payload: { reason: message.slice(0, 300) },
            });
          }
        }

        return Response.json({ ok: true, id }, { status: 200 });
      },
    },
  },
});

async function dispatchEmails(req: {
  id?: string;
  full_name: string;
  email: string;
  phone: string;
  city: string;
  service_type: string;
  problem_description?: string | null;
  spa_brand?: string | null;
  spa_model?: string | null;
  urgency?: string | null;
  preferred_date?: string | null;
}) {
  const adminEmail = "info@ocarinaspa.ca";
  const summary =
    `Nouvelle demande de service — ${req.service_type}\n\n` +
    `Nom: ${req.full_name}\n` +
    `Téléphone: ${req.phone}\n` +
    `Courriel: ${req.email}\n` +
    `Ville: ${req.city}\n` +
    (req.urgency ? `Urgence: ${req.urgency}\n` : "") +
    (req.preferred_date ? `Date souhaitée: ${req.preferred_date}\n` : "") +
    (req.spa_brand ? `Marque: ${req.spa_brand}\n` : "") +
    (req.spa_model ? `Modèle: ${req.spa_model}\n` : "") +
    (req.problem_description ? `\nProblème:\n${req.problem_description}\n` : "");

  // Sent through SMTP; a refused or unconfigured send throws so the caller records a follow-up task.
  const { enqueueTransactionalEmail } = await import("@/lib/email-queue.server");
  const undelivered: string[] = [];
  const send = async (message: { to: string; subject: string; html: string; text: string }) => {
    if (!(await enqueueTransactionalEmail(message)))
      undelivered.push(message.to === adminEmail ? "admin" : "customer");
  };

  const adminHtml =
    `<h2>Nouvelle demande de service</h2>` +
    `<p><strong>${escapeHtml(req.service_type)}</strong></p>` +
    `<ul>` +
    `<li>Nom: ${escapeHtml(req.full_name)}</li>` +
    `<li>Téléphone: <a href="tel:${escapeHtml(req.phone)}">${escapeHtml(req.phone)}</a></li>` +
    `<li>Courriel: <a href="mailto:${escapeHtml(req.email)}">${escapeHtml(req.email)}</a></li>` +
    `<li>Ville: ${escapeHtml(req.city)}</li>` +
    (req.urgency ? `<li>Urgence: ${escapeHtml(req.urgency)}</li>` : "") +
    (req.preferred_date ? `<li>Date: ${escapeHtml(req.preferred_date)}</li>` : "") +
    (req.spa_brand ? `<li>Marque: ${escapeHtml(req.spa_brand)}</li>` : "") +
    (req.spa_model ? `<li>Modèle: ${escapeHtml(req.spa_model)}</li>` : "") +
    `</ul>` +
    (req.problem_description
      ? `<p><strong>Description:</strong><br>${escapeHtml(req.problem_description).replace(/\n/g, "<br>")}</p>`
      : "");

  const clientHtml =
    `<h2>Merci ${escapeHtml(req.full_name)} !</h2>` +
    `<p>Nous avons bien reçu votre demande pour <strong>${escapeHtml(req.service_type)}</strong> à ${escapeHtml(req.city)}.</p>` +
    `<p>Notre équipe vous contactera très rapidement. Pour une urgence, appelez-nous au <a href="tel:${PUBLIC_PHONE.tel}">${PUBLIC_PHONE.display}</a>.</p>` +
    `<p style="color:#666;font-size:13px;margin-top:24px">— L'équipe Ocarina Spa Québec</p>`;

  // Admin notification
  await send({
    to: adminEmail,
    subject: `Nouvelle demande — ${req.service_type} (${req.city})`,
    html: adminHtml,
    text: summary,
  });

  // Client acknowledgment
  await send({
    to: req.email,
    subject: `Nous avons bien reçu votre demande — Ocarina Spa Québec`,
    html: clientHtml,
    text: `Bonjour ${req.full_name},\n\nNous avons bien reçu votre demande pour ${req.service_type} à ${req.city}.\nNotre équipe vous contactera rapidement.\n\nUrgence ? ${PUBLIC_PHONE.display}\n\n— Ocarina Spa Québec`,
  });
  if (undelivered.length) throw new Error(`email not delivered: ${undelivered.join(", ")}`);
}

function escapeHtml(s: string) {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}
