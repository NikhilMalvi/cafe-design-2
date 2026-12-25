export interface OpeningDay {
  day: string;
  /** JS weekday: 0 = Sunday, 1 = Monday, ... 6 = Saturday */
  dayIndex: number;
  /** 24-hour HH:MM format, e.g. "08:00". Null when placeholder. */
  open: string | null;
  /** 24-hour HH:MM format, e.g. "18:00". Null when placeholder. */
  close: string | null;
  /** Set true if closed all day */
  closed?: boolean;
  /** Shown when open/close are still placeholders */
  placeholderLabel?: string;
}

const WEEKDAY_MAP: Record<string, number> = {
  Sun: 0,
  Mon: 1,
  Tue: 2,
  Wed: 3,
  Thu: 4,
  Fri: 5,
  Sat: 6,
};

export interface CafeNow {
  dayIndex: number;
  minutesNow: number;
  dateISO: string;
  usingCafeTimeZone: boolean;
}

export function getNowInTimeZone(timeZone: string | null): CafeNow {
  const now = new Date();
  let effectiveZone: string | undefined;
  let usingCafeTimeZone = false;

  if (timeZone) {
    try {
      Intl.DateTimeFormat('en-GB', { timeZone });
      effectiveZone = timeZone;
      usingCafeTimeZone = true;
    } catch {
      effectiveZone = undefined;
    }
  }

  const formatter = new Intl.DateTimeFormat('en-US', {
    timeZone: effectiveZone,
    weekday: 'short',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  });

  const parts = formatter.formatToParts(now);
  const lookup = (type: string) => parts.find((part) => part.type === type)?.value ?? '';

  const weekdayStr = lookup('weekday');
  const year = lookup('year');
  const month = lookup('month');
  const day = lookup('day');
  const hourRaw = Number(lookup('hour'));
  const hour = hourRaw === 24 ? 0 : hourRaw;
  const minute = Number(lookup('minute'));

  return {
    dayIndex: WEEKDAY_MAP[weekdayStr] ?? now.getDay(),
    minutesNow: hour * 60 + minute,
    dateISO: `${year}-${month}-${day}`,
    usingCafeTimeZone,
  };
}

export function parseTimeToMinutes(hhmm: string): number | null {
  const match = /^(\d{2}):(\d{2})$/.exec(hhmm);
  if (!match) return null;
  const hours = Number(match[1]);
  const minutes = Number(match[2]);
  if (hours < 0 || hours > 23 || minutes < 0 || minutes > 59) return null;
  return hours * 60 + minutes;
}

export function formatTimeDisplay(hhmm: string): string {
  const total = parseTimeToMinutes(hhmm);
  if (total === null) return hhmm;
  const hours = Math.floor(total / 60);
  const mins = total % 60;
  const suffix = hours >= 12 ? 'pm' : 'am';
  const hour12 = hours % 12 === 0 ? 12 : hours % 12;
  return mins === 0 ? `${hour12}${suffix}` : `${hour12}:${String(mins).padStart(2, '0')}${suffix}`;
}

export function formatDayHours(day: OpeningDay): string {
  if (day.closed) return 'Closed';
  if (day.open && day.close) {
    return `${formatTimeDisplay(day.open)} – ${formatTimeDisplay(day.close)}`;
  }
  return day.placeholderLabel ?? '[Opening hours]';
}

export interface OpenStatus {
  isOpen: boolean;
  label: string;
  todayHours: string;
  today: OpeningDay;
  confirmed: boolean;
}

export function getOpenStatus(hours: OpeningDay[], timeZone: string | null): OpenStatus {
  const cafeNow = getNowInTimeZone(timeZone);
  const today = hours.find((entry) => entry.dayIndex === cafeNow.dayIndex) ?? hours[0];
  const todayHours = formatDayHours(today);

  if (!timeZone || (!today.closed && (!today.open || !today.close))) {
    return {
      isOpen: false,
      label: 'Hours pending confirmation',
      todayHours,
      today,
      confirmed: false,
    };
  }

  if (today.closed) {
    return {
      isOpen: false,
      label: 'Closed now',
      todayHours: 'Closed',
      today,
      confirmed: true,
    };
  }

  const openMinutes = parseTimeToMinutes(today.open ?? '');
  const closeMinutes = parseTimeToMinutes(today.close ?? '');

  if (openMinutes === null || closeMinutes === null) {
    return {
      isOpen: false,
      label: 'Hours pending confirmation',
      todayHours,
      today,
      confirmed: false,
    };
  }

  const isOpen =
    closeMinutes > openMinutes
      ? cafeNow.minutesNow >= openMinutes && cafeNow.minutesNow < closeMinutes
      : cafeNow.minutesNow >= openMinutes || cafeNow.minutesNow < closeMinutes;

  return {
    isOpen,
    label: isOpen ? `Open now until ${formatTimeDisplay(today.close!)}` : 'Closed now',
    todayHours,
    today,
    confirmed: true,
  };
}

export function getDayForISODate(dateISO: string, hours: OpeningDay[]): OpeningDay | null {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(dateISO);
  if (!match) return null;
  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  const utcDate = new Date(Date.UTC(year, month - 1, day));
  if (
    utcDate.getUTCFullYear() !== year ||
    utcDate.getUTCMonth() !== month - 1 ||
    utcDate.getUTCDate() !== day
  ) {
    return null;
  }
  return hours.find((entry) => entry.dayIndex === utcDate.getUTCDay()) ?? null;
}

export function buildWhatsAppUrl(whatsappDigits: string, message: string): string {
  const cleaned = whatsappDigits.replace(/\D/g, '');
  return `https://wa.me/${cleaned}?text=${encodeURIComponent(message)}`;
}
