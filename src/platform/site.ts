import info from '../../site-info.json';

/**
 * The business details from the owner's records. Show these instead of
 * inventing names, phone numbers or addresses.
 */
export const site = info as {
  businessName: string;
  tagline: string;
  phone: string | null;
  email: string | null;
  inquiryMode: 'contact' | 'booking' | 'off';
};

/** The images the owner uploaded and the library photos added: show them with <img src={asset(image.src)} />. */
export const siteImages = (info as { images?: { src: string; name: string; width: number; height: number }[] })
  .images ?? [];

/**
 * Credits the library photos' licences ask for. Show them in the footer on
 * every page: <p data-photo-credits>Photos: {photoCredits.join(' · ')}</p>.
 */
export const photoCredits = (info as { photoCredits?: string[] }).photoCredits ?? [];

/**
 * The address of a file the site serves, such as asset('images/upload_….webp').
 * Use it for every image: the same build is previewed under a path and published at the root.
 */
export function asset(path: string): string {
  const base = document.querySelector('meta[name="appsolvo-base"]')?.getAttribute('content') ?? '/';
  return (base.endsWith('/') ? base : base + '/') + path.replace(/^[/]+/, '');
}

export type InquiryInput = {
  name: string;
  email?: string;
  phone?: string;
  message: string;
  /** YYYY-MM-DD, for booking requests without time slots. */
  preferredDate?: string;
  /** The start of the chosen slot, from getBookingSlots(), when bookings use time slots. */
  slotStart?: string;
};

/** A time a visitor can book: start is what sendInquiry needs; date and time are local. */
export type BookingSlot = { start: string; date: string; time: string; remaining: number };

/** Opening hours are set up for this site: booking forms must offer these slots. */
export const booking = (info as {
  booking?: { handle: string; slotMinutes: number; timezone: string; confirmMode: 'manual' | 'auto' } | null;
}).booking ?? null;

/** The slots visitors can still book, soonest first. Empty when the owner has not set up opening hours. */
export async function getBookingSlots(): Promise<BookingSlot[]> {
  if (!booking) return [];
  const live = document.querySelector('meta[name="appsolvo-mode"]')?.getAttribute('content') !== 'preview';
  const response = await fetch(live ? '/api/site-bookings' : '/api/site-bookings?site=' + encodeURIComponent(booking.handle));
  if (!response.ok) return [];
  const body = (await response.json().catch(() => null)) as { slots?: BookingSlot[] } | null;
  return body?.slots ?? [];
}

export class InquiryError extends Error {}

/**
 * Send a contact or booking request to the owner. It arrives in the owner's
 * Requests inbox (and their workflows). Needs an email or a phone number, a
 * message of at least 5 characters, and the visitor's consent to be contacted.
 */
export async function sendInquiry(input: InquiryInput): Promise<{ bookingStatus?: 'requested' | 'confirmed' }> {
  if (site.inquiryMode === 'off') throw new InquiryError('This form is turned off.');
  if (document.querySelector('meta[name="appsolvo-mode"]')?.getAttribute('content') === 'preview') {
    throw new InquiryError('This is a preview: forms send from the published site.');
  }
  let response: Response;
  try {
    response = await fetch('/api/site-inquiries', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        requestId: crypto.randomUUID(),
        name: input.name,
        email: input.email ?? '',
        phone: input.phone ?? '',
        message: input.message,
        preferredDate: input.preferredDate ?? '',
        slotStart: input.slotStart ?? '',
        consent: true,
        website: '',
      }),
    });
  } catch {
    throw new InquiryError('You appear to be offline. Check your connection and try again.');
  }
  if (!response.ok) {
    const body = (await response.json().catch(() => null)) as { error?: unknown } | null;
    throw new InquiryError(typeof body?.error === 'string' ? body.error : 'Something went wrong. Please try again.');
  }
  const sent = (await response.json().catch(() => null)) as { bookingStatus?: 'requested' | 'confirmed' } | null;
  return { bookingStatus: sent?.bookingStatus };
}
