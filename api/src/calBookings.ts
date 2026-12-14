const BOOKINGS_ENDPOINT = 'https://api.cal.com/v2/bookings';
const BOOKINGS_API_VERSION = '2026-05-01';

interface CalBooking {
  id: string;
  title: string;
  start: string;
  end: string | null;
  status: string;
  attendees: { name: string; email: string; timeZone?: string }[];
  description: string;
  location: string;
  meetingUrl: string;
}

export class CalBookingsError extends Error {}

function readText(value: unknown): string {
  return typeof value === 'string' ? value.trim() : '';
}

function httpsUrl(value: unknown): string {
  const text = readText(value);
  return /^https:\/\/[^\s/]+/i.test(text) ? text : '';
}

function normalizeBooking(value: unknown): CalBooking | null {
  if (!value || typeof value !== 'object') return null;
  const booking = value as Record<string, unknown>;
  const id = readText(booking.uid) || (typeof booking.id === 'number' ? String(booking.id) : '');
  const start = readText(booking.start);
  if (!id || !Number.isFinite(Date.parse(start))) return null;

  const attendees = Array.isArray(booking.attendees)
    ? booking.attendees.flatMap((value: unknown) => {
        if (!value || typeof value !== 'object') return [];
        const attendee = value as Record<string, unknown>;
        return [{
          name: readText(attendee.name) || 'Guest',
          email: readText(attendee.email) || readText(attendee.displayEmail),
          timeZone: readText(attendee.timeZone) || undefined,
        }];
      })
    : [];

  const end = readText(booking.end);
  return {
    id,
    title: readText(booking.title) || 'Campaign Consultation',
    start,
    end: Number.isFinite(Date.parse(end)) ? end : null,
    status: readText(booking.status).toLowerCase(),
    attendees,
    description: readText(booking.description),
    location: readText(booking.location),
    meetingUrl: httpsUrl(booking.meetingUrl) || httpsUrl(booking.location),
  };
}

export async function listCalBookings(apiKey: string): Promise<CalBooking[]> {
  const url = new URL(BOOKINGS_ENDPOINT);
  url.searchParams.set('limit', '100');
  const signal = AbortSignal.timeout(10_000);
  const bookings = new Map<string, CalBooking>();
  const cursors = new Set<string>();

  while (true) {
    const response = await fetch(url.href, {
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'cal-api-version': BOOKINGS_API_VERSION,
      },
      signal,
    });

    if (response.status === 401 || response.status === 403) {
      throw new CalBookingsError('Cal.com rejected the Railway API key. Check that it belongs to the booking account and has booking access.');
    }
    if (response.status === 429) {
      throw new CalBookingsError('Cal.com is rate limiting calendar requests. Try refreshing in a moment.');
    }
    if (!response.ok) {
      throw new CalBookingsError(`Cal.com returned HTTP ${response.status}. Try refreshing the calendar.`);
    }

    const payload = (await response.json()) as {
      status?: unknown;
      data?: unknown;
      pagination?: { hasMore?: unknown; nextCursor?: unknown };
    } | null;
    if (payload?.status !== 'success' || !Array.isArray(payload.data) ||
        typeof payload.pagination?.hasMore !== 'boolean') {
      throw new CalBookingsError('Cal.com returned an unexpected bookings response.');
    }

    for (const item of payload.data) {
      const booking = normalizeBooking(item);
      if (booking) bookings.set(booking.id, booking);
    }

    if (!payload.pagination.hasMore) return [...bookings.values()];
    const cursor = readText(payload.pagination.nextCursor);
    if (!cursor || cursors.has(cursor)) {
      throw new CalBookingsError('Cal.com returned an invalid bookings cursor.');
    }
    cursors.add(cursor);
    url.searchParams.set('cursor', cursor);
  }
}
