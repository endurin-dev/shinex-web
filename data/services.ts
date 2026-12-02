export type Service = {
  id: number;
  title: string;
  shortTitle: string;
  image: string;
  icon: string;
};

export const services: Service[] = [
  { id: 1, title: "End of Lease Cleaning", shortTitle: "End of Lease", image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=700&q=85", icon: "⌂" },
  { id: 2, title: "Commercial & Office Cleaning", shortTitle: "Commercial & Office", image: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=700&q=85", icon: "▣" },
  { id: 3, title: "Residential House Cleaning", shortTitle: "Residential House", image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=700&q=85", icon: "⌂" },
  { id: 4, title: "Restaurant & Food Area Cleaning", shortTitle: "Restaurant & Food Area", image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=700&q=85", icon: "♜" },
  { id: 5, title: "Professional Window Cleaning", shortTitle: "Professional Window", image: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=700&q=85", icon: "▦" },
  { id: 6, title: "High Pressure Cleaning", shortTitle: "High Pressure", image: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=700&q=85", icon: "◈" }
];
