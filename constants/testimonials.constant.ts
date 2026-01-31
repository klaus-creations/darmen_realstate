import type { Stat } from "@/types/ststs";
import type { Testimonial } from "@/types/testimonial";

export const STATS: Stat[] = [
  { label: 'Premium House', value: '80+' },
  { label: 'Agent House', value: '500+' },
  { label: 'Happy Clients', value: '2K+' },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: '1',
    name: 'Sarah Johnson',
    role: 'Home Owner',
    content: "Housify made finding our dream home in San Francisco effortless. Their team's attention to detail and market knowledge is unmatched.",
    avatar: 'https://i.pravatar.cc/150?u=sarah',
    rating: 5,
  },
  {
    id: '2',
    name: 'Michael Chen',
    role: 'Real Estate Investor',
    content: 'The professionalism and transparency I experienced with Housify was refreshing. They helped me secure three high-yield properties in months.',
    avatar: 'https://i.pravatar.cc/150?u=michael',
    rating: 5,
  },
  {
    id: '3',
    name: 'Emily Davis',
    role: 'First-time Buyer',
    content: "As a first-time buyer, I was nervous. Housify walked me through every step and found me a perfect loft that fit my budget perfectly.",
    avatar: 'https://i.pravatar.cc/150?u=emily',
    rating: 4,
  },
];

