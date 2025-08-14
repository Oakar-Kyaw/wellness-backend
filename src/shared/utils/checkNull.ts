import { plainToInstance } from "class-transformer";

export function getUpdateValue<T>(newValue: T | undefined, oldValue: T | null | undefined): T | null {
  if (newValue !== undefined) {
    // if newValue exists (even null), use it
    return newValue;
  }
  // newValue undefined => fallback to oldValue if valid, else null
  if (oldValue === undefined || oldValue === null || oldValue === '') {
    return null;
  }
  return oldValue;
}

export function sanitize_data(sanitize_data, data) {
  return plainToInstance(sanitize_data, data)
}