export type Service = {
  id: number;
  title: string;
  shortTitle: string;
  description: string;
  image: string;
  icon: string;
};

export const services: Service[] = [
  { id: 1, title: "End of Lease Cleaning", shortTitle: "End of Lease", description: "An agent-ready clean to help you hand back the keys with confidence.", image: "/uploads/2a2dabdb-69c2-4ad6-be6c-d485d23e1b12.webp", icon: "⌂" },
  { id: 2, title: "Commercial & Office Cleaning", shortTitle: "Commercial & Office", description: "Keep your workplace clean and presentable with one-off or scheduled service.", image: "/uploads/8148fec3-8308-46e4-9b29-da28c5621040.webp", icon: "▣" },
  { id: 3, title: "Residential House Cleaning", shortTitle: "Residential House", description: "Reliable home cleaning, from regular upkeep to deep cleans and one-off refreshes.", image: "/uploads/db05c405-0fba-435c-a27c-1c28fb8d78ec.webp", icon: "⌂" },
  { id: 4, title: "Restaurant & Food Area Cleaning", shortTitle: "Restaurant & Food Area", description: "Hygienic cleaning for dining rooms, kitchens and food-preparation areas.", image: "/uploads/23443aba-f602-4c91-a440-5690866369e5.webp", icon: "♜" },
  { id: 5, title: "Professional Window Cleaning", shortTitle: "Professional Window", description: "Streak-free glass for homes, shopfronts and commercial buildings.", image: "/uploads/4211d08f-9aa2-4945-a9f8-09edf8501037.webp", icon: "▦" },
  { id: 6, title: "High Pressure Cleaning", shortTitle: "High Pressure", description: "Remove grime, moss and stains from driveways, patios and outdoor surfaces.", image: "/uploads/75edfd4e-a7ca-4322-99d9-1963866b1b9e.webp", icon: "◈" }
];
