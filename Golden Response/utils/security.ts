export function maskPhone(phone: string) {
  if (phone.length <= 4) return phone;
  return `${"*".repeat(Math.max(0, phone.length - 4))}${phone.slice(-4)}`;
}

export function normalizePhone(countryCode: string, phone: string) {
  return `${countryCode}${phone}`.replace(/[^\d+]/g, "");
}
