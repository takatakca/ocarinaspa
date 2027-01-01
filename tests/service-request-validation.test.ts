import { describe, expect, it } from "vitest";
import { requestMessages } from "@/lib/service-request-messages";
import { invalidFields, requestSchema } from "@/lib/service-request-validation";

const fields = [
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
] as const;

const valid = {
  full_name: "Test",
  phone: "5145550100",
  email: "fixture@example.invalid",
  city: "Ville test",
  service_type: "Autre",
  consent: "on",
};

function errors(data: unknown, native: string[] = []) {
  const result = requestSchema.safeParse(data);
  return invalidFields(result.success ? [] : result.error.issues, native);
}

describe("service request validation", () => {
  it("lists each known control once in form order across native and schema errors", () => {
    const issues = [...fields].reverse().map((name) => ({ path: [name] }));
    const extra = [{ path: [] }, { path: ["unknown"] }, { path: [0] }];
    const native = ["email", "email", "preferred_date", "constructor"];
    expect(invalidFields([...issues, ...extra], native)).toEqual(fields);
  });

  it("clears only corrected fields and keeps a native date error on an empty date value", () => {
    const draft = { ...valid, phone: "123", email: "invalid", preferred_date: "" };
    const badDate = ["preferred_date"];
    expect(errors(draft, [...badDate, "email"])).toEqual(["phone", "email", "preferred_date"]);
    const fixedPhone = { ...draft, phone: valid.phone };
    expect(errors(fixedPhone, badDate)).toEqual(["email", "preferred_date"]);
    expect(errors({ ...valid, preferred_date: "" }, badDate)).toEqual(["preferred_date"]);
    expect(errors({ ...valid, preferred_date: "2028-02-29" })).toEqual([]);
  });

  it("requires contact details, service choice and explicit checkbox consent", () => {
    expect(errors({})).toEqual(["full_name", "phone", "email", "city", "service_type", "consent"]);
    expect(errors({ ...valid, full_name: " X ", city: " ", service_type: "" })).toEqual([
      "full_name",
      "city",
      "service_type",
    ]);
    for (const consent of [undefined, "", "off", true]) {
      expect(errors({ ...valid, consent })).toEqual(["consent"]);
    }
    expect(errors(valid)).toEqual([]);
  });

  it("applies length limits after trimming and accepts the exact maximum", () => {
    const limits = {
      full_name: 100,
      phone: 30,
      city: 100,
      postal_code: 10,
      spa_brand: 80,
      spa_model: 80,
      problem_description: 1500,
    };
    for (const [name, max] of Object.entries(limits)) {
      const value = "1".repeat(max);
      expect(errors({ ...valid, [name]: " " + value + " " })).toEqual([]);
      expect(errors({ ...valid, [name]: value + "1" })).toEqual([name]);
    }
    expect(errors({ ...valid, email: "x".repeat(256) + "@example.invalid" })).toEqual(["email"]);
  });

  it("provides a correction message for every field in French, English and Spanish", () => {
    expect(Object.keys(requestSchema.shape).sort()).toEqual([...fields].sort());
    for (const locale of ["fr", "en", "es"] as const) {
      for (const field of fields) {
        expect(requestMessages[locale][field]).toMatch(/\S/);
      }
    }
  });
});
