export function strongPassword(value: unknown): value is string;
export function hashPassword(value: string): Promise<string>;
export function verifyPassword(value: string, stored?: string | null): Promise<boolean>;
