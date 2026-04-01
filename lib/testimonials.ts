export type Testimonial = {
  quote: string;
  name: string;
  role: string;
  company: string;
};

export const testimonials: Testimonial[] = [
  {
    quote:
      "They treated our home like infrastructure that had to last generations. Communication was surgical, and the finish tolerances feel bespoke.",
    name: "Elena Vasquez",
    role: "Principal",
    company: "Vasquez Family Office",
  },
  {
    quote:
      "Complex structural coordination, zero drama on site, and a punch list that was essentially decorative. That is rare in this market.",
    name: "Marcus Lowell",
    role: "Development Director",
    company: "Lowell & Co.",
  },
  {
    quote:
      "The before-and-after storytelling matched reality. Our board saw the value immediately, and the building performs as promised.",
    name: "Priya Nair",
    role: "COO",
    company: "Northline Living",
  },
];
