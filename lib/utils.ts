import { clsx, type ClassValue } from "clsx";
export function cn(...inputs: ClassValue[]) {
  return clsx(inputs);
}
export function formatDate(date: Date | string, locale = "en") {
  return new Intl.DateTimeFormat(locale, {
    month: "short",
    day: "numeric",
  }).format(new Date(date));
}
export function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value));
}
