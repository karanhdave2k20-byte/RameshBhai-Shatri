import crypto from "node:crypto";

/**
 * Generate a concise, collision-resistant reference code for stored enquiries.
 */
export function createReferenceCode(prefix: "APT" | "CNT"): string {
  const datePart = new Date().toISOString().slice(2, 10).replace(/-/g, "");
  const randPart = crypto.randomBytes(3).toString("hex").toUpperCase();
  return `RBS-${prefix}-${datePart}-${randPart}`;
}
