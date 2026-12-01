const DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

export const toKey = (date: Date) => {
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${date.getFullYear()}-${month}-${day}`;
};

export const fromKey = (key: string) => {
  const [year, month, day] = key.split("-").map(Number);
  return new Date(year, month - 1, day);
};

export const todayKey = () => toKey(new Date());

export const addDays = (key: string, days: number) => {
  const date = fromKey(key);
  date.setDate(date.getDate() + days);
  return toKey(date);
};

export const daysFromToday = (key: string) => {
  const oneDay = 24 * 60 * 60 * 1000;
  return Math.round((fromKey(key).getTime() - fromKey(todayKey()).getTime()) / oneDay);
};

export const formatDate = (key: string) => {
  const date = fromKey(key);
  return `${DAYS[date.getDay()]}, ${MONTHS[date.getMonth()]} ${date.getDate()}`;
};

export const formatTime = (time: string) => {
  const [hours, minutes] = time.split(":").map(Number);
  const suffix = hours < 12 ? "AM" : "PM";
  const hour12 = hours % 12 === 0 ? 12 : hours % 12;
  return `${hour12}:${String(minutes).padStart(2, "0")} ${suffix}`;
};

export const dueText = (dueDate: string, dueTime: string | null) => {
  const days = daysFromToday(dueDate);
  let day = formatDate(dueDate);
  if (days === 0) day = "Today";
  if (days === 1) day = "Tomorrow";
  if (days === -1) day = "Yesterday";
  return dueTime ? `${day}, ${formatTime(dueTime)}` : day;
};

export const shortDay = (key: string) => DAYS[fromKey(key).getDay()];
export const shortMonth = (key: string) => MONTHS[fromKey(key).getMonth()];
export const dayNumber = (key: string) => String(fromKey(key).getDate());

export const todayText = () =>
  new Date().toLocaleDateString("en-CA", { weekday: "long", month: "long", day: "numeric" });
