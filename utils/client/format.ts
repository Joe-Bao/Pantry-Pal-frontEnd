const MONTH_DAYS = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];

export function KeyToId(PK: string): string {
  let split = PK.split("#");
  return split[split.length - 1];
}

export function ISO8601DateToEpochSeconds(date: string) {
  return new Date(date).getTime() / 1000;
}