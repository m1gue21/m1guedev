export const site = {
  name: "Miguel Ángel Gallego Álvarez",
  shortName: "Miguel Gallego",
  email: "m1guedev21@gmail.com",
  linkedin: "https://www.linkedin.com/in/miguel-angel-gallego-alvarez-71398625b/",
  whatsappNumber: "573116010284",
  github: "https://github.com/m1gue21",
  location: "Colombia (remoto desde Manizales)",
  navHrefs: ["#security", "#labs", "#about", "#stack", "#projects", "#experience", "#contact"],
  seo: {
    /** Banner image — optimal aspect ratio for og:twitter cards (1024×273) */
    ogImage: "/images/og-image.png",
    ogImageWidth: 1024,
    ogImageHeight: 273,
    twitterHandle: "@m1gue21",
  },
};

/** Enlace de WhatsApp con mensaje prellenado. */
export function whatsappUrl(message: string): string {
  return `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

