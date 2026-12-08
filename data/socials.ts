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
    handle: "@shinexpropertyservices", // TODO: replace with your real handle
    href: "https://www.instagram.com/", // TODO: replace with your Instagram profile link
  },
  {
    id: "tiktok",
    label: "TikTok",
    handle: "@shinexpropertyservices",
    href: "https://www.tiktok.com/@shinexpropertyservices",
  },
];