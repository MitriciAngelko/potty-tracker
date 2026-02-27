const DATE_OPTIONS = { year: "numeric", month: "short", day: "numeric" };
const TIME_OPTIONS = { hour: "numeric", minute: "2-digit" };

export function formatTime(timestamp) {
  const d = new Date(timestamp);
  return d.toLocaleTimeString(undefined, TIME_OPTIONS);
}

export function formatDateHeader(timestamp) {
  const d = new Date(timestamp);
  return d.toLocaleDateString(undefined, DATE_OPTIONS);
}

export function groupEventsByDay(events) {
  const groups = {};
  for (const event of events) {
    const d = new Date(event.timestamp);
    const key = d.toISOString().slice(0, 10); // YYYY-MM-DD
    if (!groups[key]) groups[key] = [];
    groups[key].push(event);
  }
  return Object.entries(groups)
    .sort(([a], [b]) => (a < b ? 1 : -1))
    .map(([dateKey, dayEvents]) => ({
      dateKey,
      events: dayEvents
    }));
}
