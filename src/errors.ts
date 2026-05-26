export class FeeCalculationError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "FeeCalculationError";
  }
}

export class ValidationError extends FeeCalculationError {
  constructor(message: string) {
    super(message);
    this.name = "ValidationError";
  }
}
