import { profile } from "@/data/profile";

const [BIRTH_Y, BIRTH_M, BIRTH_D] = profile.birthDate.split("-").map(Number);
const DAY = 86_400_000;

const birthdayOf = (year: number) => new Date(year, BIRTH_M - 1, BIRTH_D);

/** Whole years of age and days to the next birthday. */
export function ageAt(now: Date) {
  let years = now.getFullYear() - BIRTH_Y;
  if (now < birthdayOf(now.getFullYear())) years--;

  const next = birthdayOf(BIRTH_Y + years + 1);

  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const daysToNext = Math.round((next.getTime() - today.getTime()) / DAY);
  const isBirthday = now.getMonth() === BIRTH_M - 1 && now.getDate() === BIRTH_D;

  return { years, daysToNext, isBirthday };
}
