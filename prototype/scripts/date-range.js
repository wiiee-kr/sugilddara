function formatCalendarDate(isoDate, showYear = false) {
  const date = new Date(isoDate + 'T00:00:00Z');
  if (!Number.isFinite(date.getTime()) || date.toISOString().slice(0, 10) !== isoDate) return '';

  const year = showYear ? date.getUTCFullYear() + '.' : '';
  const weekday = '일월화수목금토'[date.getUTCDay()];
  return year + (date.getUTCMonth() + 1) + '.' + date.getUTCDate() + '(' + weekday + ')';
}

function formatDateRange(start, end) {
  if (typeof start !== 'string' || typeof end !== 'string' || !start || !end) return '';
  const showYear = start.slice(0, 4) !== end.slice(0, 4);
  const first = formatCalendarDate(start, showYear);
  const last = formatCalendarDate(end, showYear);
  return first && last ? first + '~' + last : '';
}
