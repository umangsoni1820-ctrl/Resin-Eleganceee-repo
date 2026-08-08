export const brand = {
  name: "Resin Eleganceee",
  artist: "Urvashi Soni",
  label: "Luxury Resin Elegancee",
  category: "Custom handmade resin art",
  cityLine: "Made in India. Worldwide shipping.",
  instagramUrl:
    process.env.NEXT_PUBLIC_INSTAGRAM_URL ?? "https://www.instagram.com/resin_eleganceee/",
  whatsappNumber: "919824689148",
  phoneDisplay: "+91 98246 89148",
  email: "",
  primaryAction: "Message to order",
  secondaryAction: "View Instagram",
  whatsappMessage:
    "Hi Resin Eleganceee, I want to place a custom resin order. Please share options and pricing.",
};

export function getWhatsAppUrl(message = brand.whatsappMessage) {
  return `https://wa.me/${brand.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
