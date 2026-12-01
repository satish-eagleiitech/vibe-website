import type { VybeBooking } from "@/lib/bookings/storage";

const VIEWED_KEY = "vybe-bookings-viewed";
export const BOOKINGS_VIEWED_EVENT = "vybe-bookings-viewed-updated";

function canUseStorage() {
  return typeof window !== "undefined" && !!window.localStorage;
}

function readViewedIds(): string[] {
  if (!canUseStorage()) return [];
  try {
    const raw = window.localStorage.getItem(VIEWED_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((id) => typeof id === "string") : [];
  } catch {
    return [];
  }
}

function writeViewedIds(ids: string[]) {
  if (!canUseStorage()) return;
  window.localStorage.setItem(VIEWED_KEY, JSON.stringify(ids));
  window.dispatchEvent(new Event(BOOKINGS_VIEWED_EVENT));
}

export function markBookingViewed(id: string) {
  const ids = readViewedIds();
  if (ids.includes(id)) return;
  writeViewedIds([...ids, id]);
}

export function unviewedBookingsCount(bookings: VybeBooking[]) {
  const viewed = new Set(readViewedIds());
  return bookings.filter(
    (item) => (item.status ?? "confirmed") !== "cancelled" && !viewed.has(item.id),
  ).length;
}