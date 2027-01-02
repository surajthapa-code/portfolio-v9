/**
 * Client-side email assembler to avoid exposing raw static email addresses
 * or `mailto:` links inside initial SSR HTML payloads.
 */
const USER_PARTS = ["suraj", "thapa", "7787"] as const;
const DOMAIN_PARTS = ["gmail", ".", "com"] as const;

export function getContactEmail(): string {
  return `${USER_PARTS.join("")}@${DOMAIN_PARTS.join("")}`;
}
