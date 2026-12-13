// The Christmas look runs from 1 December to Epiphany (6 January), in the visitor's local time.
export function isChristmasSeason(date: Date) {
  const month = date.getMonth() + 1;
  return month === 12 || (month === 1 && date.getDate() <= 6);
}

// christmas.css applies only while <html data-season="christmas"> is set.
export function applySeason(date = new Date()) {
  if (isChristmasSeason(date)) document.documentElement.dataset.season = 'christmas';
}
