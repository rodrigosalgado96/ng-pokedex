export function toCamelCaseKey(key: string): string {
  return key.replace(/_([a-zA-Z0-9])/g, (_, c: string) => c.toUpperCase());
}

export function camelize<T = any>(input: any): T {
  if (Array.isArray(input)) {
    return input.map((item) => camelize(item)) as any;
  }
  if (input !== null && typeof input === 'object') {
    const result: any = {};
    for (const [key, value] of Object.entries(input)) {
      const newKey = toCamelCaseKey(key);
      result[newKey] = camelize(value);
    }
    return result as T;
  }
  return input as T;
}

export function capitalizeFirstLetter(str: string): string {
  return str.charAt(0).toUpperCase() + str.slice(1);
}
