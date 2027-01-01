import { z } from "zod";

export const requestSchema = z.object({
  full_name: z.string().trim().min(2).max(100),
  phone: z.string().trim().min(7).max(30),
  email: z.string().trim().email().max(255),
  city: z.string().trim().min(2).max(100),
  postal_code: z.string().trim().max(10).optional().or(z.literal("")),
  service_type: z.string().min(1),
  spa_brand: z.string().trim().max(80).optional().or(z.literal("")),
  spa_model: z.string().trim().max(80).optional().or(z.literal("")),
  problem_description: z.string().trim().max(1500).optional().or(z.literal("")),
  urgency: z.string().optional().or(z.literal("")),
  preferred_date: z.string().optional().or(z.literal("")),
  consent: z.literal("on"),
});

export type RequestField = keyof typeof requestSchema.shape;

// Form order also determines where keyboard focus lands after submission.
const fieldOrder: RequestField[] = [
  "full_name",
  "phone",
  "email",
  "city",
  "postal_code",
  "service_type",
  "spa_brand",
  "spa_model",
  "urgency",
  "preferred_date",
  "problem_description",
  "consent",
];

export function invalidFields(
  issues: readonly { path: readonly PropertyKey[] }[],
  nativeInvalid: readonly string[] = [],
): RequestField[] {
  const names = new Set<PropertyKey>(nativeInvalid);
  for (const issue of issues) {
    if (issue.path.length) names.add(issue.path[0]);
  }
  return fieldOrder.filter((field) => names.has(field));
}
