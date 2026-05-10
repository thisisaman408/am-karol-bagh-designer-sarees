import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const SITE = {
  name: "Karol Bagh Designer Sarees",
  tagline: "Hand-picked silks &amp; designer drapes · Karol Bagh, Delhi",
  phone: "+91 93122 25419",
  phoneHref: "+919312225419",
  phoneLand: "+91 11-28750290",
  whatsapp: "https://wa.me/919312225419",
  email: "hello@karolbaghsarees.example",
  address: "Karol Bagh, New Delhi 110005, India",
  ig: "#",
  fb: "#",
  hours: "Mon–Sat, 11:00 to 20:30 IST · Sun, 12:00 to 19:00 IST",
} as const;
