export function getSuffix(day) {
  const lastDigits = day % 100;
  if(lastDigits >= 11 && lastDigits <= 13) {
    return 'th';
  }

  const lastDigit = day % 10;
  switch(lastDigit) {
    case 1: return 'st';
    case 2: return 'nd';
    case 3: return 'rd';
    default: return 'th';
  }
}

export function formatDate(date) {
  const month = new Intl.DateTimeFormat('en-US', { month: 'long' }).format(date);
  const day = new Intl.DateTimeFormat('en-US', { day: 'numeric' }).format(date);

  const daySuffix = getSuffix(day);
  return `${month.substring(0, 3)}. ${day}${daySuffix}`;
};

export function moveDate(date, direction) {
  const newDate = new Date(date);
  newDate.setDate(newDate.getDate() + direction);

  return newDate;
}