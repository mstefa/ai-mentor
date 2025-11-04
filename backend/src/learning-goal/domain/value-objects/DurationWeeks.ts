import { InvalidArgumentError } from '../../../shared/domain/errors/InvalidArgumentError';

const MIN_WEEKS = 1;
const MAX_WEEKS = 156; // ~3 years

export class DurationWeeks {
  readonly value: number;

  constructor(value: number) {
    this.ensureIsValid(value);
    this.value = value;
  }

  toString(): string {
    return this.value.toString();
  }

  private ensureIsValid(value: number): void {
    if (!Number.isInteger(value) || value < MIN_WEEKS || value > MAX_WEEKS) {
      throw new InvalidArgumentError(`The DurationWeeks <${value}> must be an integer between ${MIN_WEEKS} and ${MAX_WEEKS}`);
    }
  }
}
