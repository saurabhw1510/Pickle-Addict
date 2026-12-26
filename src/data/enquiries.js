import { brand } from "./content";

export function createWhatsAppEnquiry(formData) {
  const field = (name) => String(formData.get(name) || "").trim();
  const message = [
    "Hi Pickle Addict! ",
    "",
    `I'd like to enquire about *${field("subject")}*.`,
    "",
    `*Name:* ${field("name")}`,
    ...(field("email") ? [`*Email:* ${field("email")}`] : []),
    ...(field("phone") ? [`*Phone:* ${field("phone")}`] : []),
    "",
    "*Message:*",
    field("message"),
    "",
    "Please let me know the next steps. Thank you!",
    "",
    "_Enquiry from the Pickle Addict website_",
  ].join("\n");

  return `https://wa.me/${brand.phone.replace(/\D/g, "")}?text=${encodeURIComponent(message)}`;
}
