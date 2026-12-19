export type Social = {
  id: "facebook" | "instagram" | "tiktok";
  label: string;
  handle: string;
  href: string;
};

export const socials: Social[] = [
  {
    id: "facebook",
    label: "Facebook",
    handle: "ShineX Property Services",
    href: "https://www.facebook.com/share/1Dzytg7jXL/?mibextid=wwXIfr",
  },
  {
    id: "instagram",
    label: "Instagram",
    handle: "@shinex_property_services_",
    href: "https://www.instagram.com/shinex_property_services_?fqnt=MTFtYzRhOXI0NzM0NQ%3D%3D&utm_source=qr",
  },
  {
    id: "tiktok",
    label: "TikTok",
    handle: "@shinexpropertyservices",
    href: "https://www.tiktok.com/@shinexpropertyservices",
  },
];