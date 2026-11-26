/**
 * Shift a date by `amount` calendar months, clamping to the last day of the target month.
 */
function shiftMonths(date, amount) {
  const targetMonth = date.getMonth() + amount;
  const first = new Date(
    date.getFullYear(),
    targetMonth,
    1,
    date.getHours(),
    date.getMinutes(),
    date.getSeconds(),
    date.getMilliseconds()
  );
  const lastDay = new Date(first.getFullYear(), first.getMonth() + 1, 0).getDate();
  first.setDate(Math.min(date.getDate(), lastDay));
  return first;
}

/**
 * Compute exact calendar duration [years, months, days, hours, minutes, seconds]
 * between `from` and `to` using local wall-clock calendar math.
 * On Nov 27, 2026 from July 1, 2023 -> [3, 4, 26, ...].
 */
export function relationshipDuration(from, to) {
  if (to < from) return [0, 0, 0, 0, 0, 0];

  let years = to.getFullYear() - from.getFullYear();
  let anchor = shiftMonths(from, years * 12);
  if (anchor > to) {
    years -= 1;
    anchor = shiftMonths(from, years * 12);
  }

  let months =
    (to.getFullYear() - anchor.getFullYear()) * 12 +
    to.getMonth() -
    anchor.getMonth();
  let next = shiftMonths(anchor, months);
  if (next > to) {
    months -= 1;
    next = shiftMonths(anchor, months);
  }
  anchor = next;

  const dayNumber = (d) =>
    Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 86400000;
  let days = dayNumber(to) - dayNumber(anchor);
  let hours = to.getHours() - anchor.getHours();
  let minutes = to.getMinutes() - anchor.getMinutes();
  let seconds = to.getSeconds() - anchor.getSeconds();

  if (seconds < 0) {
    minutes -= 1;
    seconds += 60;
  }
  if (minutes < 0) {
    hours -= 1;
    minutes += 60;
  }
  if (hours < 0) {
    days -= 1;
    hours += 24;
  }

  return [years, months, days, hours, minutes, seconds];
}
