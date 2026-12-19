export type Faq = {
  id: string;
  question: string;
  answer: string;
  cta?: { label: string; href: string };
};

export const BUSINESS = {
  contactName: "Ashen Perera",
  contactRole: "Owner & Operator",
  phone: "+61 405 101 516",
  phoneHref: "tel:+61405101516",
  whatsappHref: "https://wa.me/61405101516?text=Hi%20ShineX%2C%20I%27d%20like%20a%20free%20cleaning%20quote.",
  facebookHref: "https://web.facebook.com/people/Shine-X-Cleaners/61594381827907/",
  email: "info@shinexproperty.com.au",
  hours: "Mon – Sat: 7:00 AM – 7:00 PM. Sun: By appointment.",
};

export const faqs: Faq[] = [
  {
    id: "services",
    question: "What services do you offer?",
    answer:
      "We offer End of Lease, Commercial & Office, Residential House, Restaurant & Food Area, Professional Window, High Pressure, and Deep & Specialised Cleaning.",
    cta: { label: "View services", href: "/services" },
  },
  {
    id: "areas",
    question: "Which areas do you service?",
    answer:
      "We service Perth and surrounding areas in Western Australia. Contact us if you're unsure whether we cover your suburb.",
  },
  {
    id: "quote",
    question: "How do I get a quote?",
    answer:
      "Quotes are free and no-obligation. Send us a request with your property type and cleaning needs and we'll get back to you.",
    cta: { label: "Request a free quote", href: "/contact" },
  },
  {
    id: "price",
    question: "How much does cleaning cost?",
    answer:
      "Pricing depends on property size, condition and the service you need. Request a free quote and we'll give you a clear price.",
    cta: { label: "Get a free quote", href: "/contact" },
  },
  {
    id: "endoflease",
    question: "Do you offer end of lease cleaning?",
    answer:
      "Yes. Our End of Lease Cleaning is designed to help you meet your property manager's requirements so you can get your bond back.",
  },
  {
    id: "insured",
    question: "Are you insured?",
    answer: "Yes, ShineX Property Services is fully insured, and our team is trusted and professional.",
  },
  {
    id: "supplies",
    question: "Do I need to provide cleaning supplies?",
    answer: "No. Our team arrives with the equipment and products needed for the job.",
  },
  {
    id: "booking",
    question: "How do I book a cleaning?",
    answer:
      "Call us, email us or send a quote request. We offer flexible booking to suit your schedule.",
    cta: { label: "Contact us", href: "/contact" },
  },
  {
    id: "guarantee",
    question: "Do you have a satisfaction guarantee?",
    answer:
      "Yes. We stand behind our work with a 100% satisfaction guarantee. If something isn't right, let us know and we'll make it right.",
  },
  {
    id: "hours",
    question: "What are your business hours?",
    answer: "Mon – Sat: 7:00 AM – 7:00 PM. Sun: By appointment.",
  },
];