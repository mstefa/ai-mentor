
import { AggregateRoot } from '../../shared/domain/AggregateRoot';
import { InvalidArgumentError } from '../../shared/domain/errors/InvalidArgumentError';
import { Uuid } from '../../shared/domain/value-objects/Uuid';
import { DurationWeeks } from './value-objects/DurationWeeks';
import { Topic } from './value-objects/Topic';

export type LearningGoalPrimitives = {
  id: string;
  topic: string;
  durationWeeks: number;
};

export class LearningGoal extends AggregateRoot {
  constructor(
    readonly id: Uuid,
    readonly topic: Topic,
    readonly durationWeeks: DurationWeeks
  ) {
    super();
    this.ensureInvariants();
  }

  toPrimitives(): LearningGoalPrimitives {
    return {
      id: this.id.value,
      topic: this.topic.value,
      durationWeeks: this.durationWeeks.value,
    };
  }

  static fromPrimitives(id: string, topic: string, durationWeeks: number): LearningGoal {
    return new LearningGoal(new Uuid(id), new Topic(topic), new DurationWeeks(durationWeeks));
  }

  /**
   * Instance-level validation. Throws InvalidArgumentError if any invariant is violated.
   * Most checks are delegated to value objects, but this method is the single place
   * to add cross-field invariants in the future.
   */
  validate(): void {
    this.ensureInvariants();
  }

  private ensureInvariants(): void {
    if (!this.topic || !this.topic.value) {
      throw new InvalidArgumentError('LearningGoal must have a non-empty topic');
    }

    const weeks = this.durationWeeks?.value;
    if (typeof weeks !== 'number' || weeks <= 0) {
      throw new InvalidArgumentError('LearningGoal must have a positive number of duration weeks');
    }
  }

  isShortTerm(): boolean {
    return this.durationWeeks.value <= 12;
  }

  isLongTerm(): boolean {
    return this.durationWeeks.value > 12;
  }

  /**
   * Convenience static validator that checks primitives without constructing the entity.
   * Useful for input validation flows before creating domain objects.
   */
  static validateGoal(topic: string, durationWeeks: number): void {
    // Value objects will throw if invalid
    new Topic(topic);
    new DurationWeeks(durationWeeks);
  }
}
