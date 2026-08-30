/** Naive 12-hour clock arithmetic — matches the design's unadorned "11:30 – 1:00" style, no am/pm. */
export function addMinutesToClock(time: string, minutes: number): string {
  const [h, m] = time.split(':').map(Number);
  const totalStart = (h % 12) * 60 + m;
  const totalEnd = totalStart + minutes;
  let endHour = Math.floor(totalEnd / 60) % 12;
  if (endHour === 0) endHour = 12;
  const endMinute = totalEnd % 60;
  return `${endHour}:${String(endMinute).padStart(2, '0')}`;
}
