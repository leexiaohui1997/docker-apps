export class ApiError extends Error {
  public readonly code: number;

  constructor(code: number, message: string) {
    super(message);
    this.name = 'ApiError';
    this.code = code;
    Object.setPrototypeOf(this, new.target.prototype);
  }
}

export class ResponseRaw<T = unknown> {
  public readonly value: T;

  constructor(value: T) {
    this.value = value;
  }
}
