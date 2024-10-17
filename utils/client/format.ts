export const ALLOWED_DIETS: string[] = [
  "gluten free",
  "dairy free",
  "ketogenic",
  "vegetarian",
  "vegan",
  "pescetarian",
  "paleo",
  "primal",
  "whole 30",
]

export function KeyToId(PK: string): string {
  let split = PK.split("#");
  return split[split.length - 1];
}

export function ISO8601DateToEpochSeconds(date: string) {
  return new Date(date).getTime() / 1000;
}

export function CapitalizeWords(str: string) {
  return str.replace(/\b\w/g, (char) => char.toUpperCase());
}