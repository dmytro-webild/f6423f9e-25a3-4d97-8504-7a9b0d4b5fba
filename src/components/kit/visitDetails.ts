export type VisitHours = { day: string; hours: string };

export type VisitDetails = {
  address?: string;
  phone?: string;
  email?: string;
  hours?: VisitHours[];
};

const pad = (n: number) => String(n).padStart(2, "0");

export const todayKey = () => {
  const now = new Date();
  return `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
};

export const directionsHref = (address: string) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`;

export const phoneHref = (phone: string) => `tel:${phone.replace(/[^\d+]/g, "")}`;

export const emailHref = (email: string) => `mailto:${email.trim()}`;

export const filledHours = (hours: VisitHours[] = []) => hours.filter((row) => row?.day?.trim() && row?.hours?.trim());
