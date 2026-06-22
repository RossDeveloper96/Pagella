const DAYS = ['Domenica', 'Lunedì', 'Martedì', 'Mercoledì', 'Giovedì', 'Venerdì', 'Sabato'];
const MONTHS = ['gen', 'feb', 'mar', 'apr', 'mag', 'giu', 'lug', 'ago', 'set', 'ott', 'nov', 'dic'];

export function formatWhen(iso: string): string {
  const d = new Date(iso);
  const now = new Date();
  const diff = now.getTime() - d.getTime();
  const dayMs = 86400000;

  if (diff < 0) {
    const ahead = Math.ceil(-diff / dayMs);
    if (ahead <= 1) return `Domani ${hhmm(d)}`;
    if (ahead <= 6) return `${DAYS[d.getDay()]} ${hhmm(d)}`;
    return `${d.getDate()} ${MONTHS[d.getMonth()]} · ${hhmm(d)}`;
  }

  const behind = Math.floor(diff / dayMs);
  if (behind === 0) return `Oggi ${hhmm(d)}`;
  if (behind === 1) return 'Ieri';
  if (behind < 7) return `${DAYS[d.getDay()]} scorso`;
  if (behind < 14) return 'La settimana scorsa';
  if (behind < 30) return `${Math.floor(behind / 7)} settimane fa`;
  return `${d.getDate()} ${MONTHS[d.getMonth()]}`;
}

export function formatDate(iso: string): string {
  const d = new Date(iso);
  return `${d.getDate()} ${MONTHS[d.getMonth()]}`;
}

function hhmm(d: Date): string {
  return `${d.getHours().toString().padStart(2, '0')}:${d.getMinutes().toString().padStart(2, '0')}`;
}
