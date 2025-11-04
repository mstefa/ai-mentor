import { AggregateRoot } from '../../shared/domain/AggregateRoot';
import { InvalidArgumentError } from '../../shared/domain/errors/InvalidArgumentError';
import { Uuid } from '../../shared/domain/value-objects/Uuid';
import { WeeklyTopic } from './value-objects/WeeklyTopic';

export type LearningPlanPrimitives = {
  id: string;
  weeklyTopics: Array<{
    weekNumber: number;
    topic: string;
    resources: Array<{ url: string; description?: string }>;
  }>;
};

export class LearningPlan extends AggregateRoot {
  constructor(readonly id: Uuid, readonly weeklyTopics: WeeklyTopic[] = []) {
    super();
    this.ensureInvariants();
  }

  toPrimitives(): LearningPlanPrimitives {
    return {
      id: this.id.value,
      weeklyTopics: this.weeklyTopics.map(w => w.toPrimitives()),
    };
  }

  static fromPrimitives(p: LearningPlanPrimitives): LearningPlan {
    const weekly = p.weeklyTopics.map(w => WeeklyTopic.fromPrimitives(w));

    return new LearningPlan(new Uuid(p.id), weekly);
  }

  validate(): void {
    this.ensureInvariants();
  }

  private ensureInvariants(): void {
    // weekNumbers must be unique and form a contiguous sequence starting at 1
    const nums = this.weeklyTopics.map(w => w.weekNumber).sort((a, b) => a - b);
    for (let i = 0; i < nums.length; i++) {
      if (nums[i] !== i + 1) {
        throw new InvalidArgumentError('weeklyTopics must have contiguous weekNumber starting at 1');
      }
    }
  }

  getWeek(weekNumber: number): WeeklyTopic | undefined {
    return this.weeklyTopics.find(w => w.weekNumber === weekNumber);
  }

  addWeek(weeklyTopic: WeeklyTopic): LearningPlan {
    if (this.weeklyTopics.some(w => w.weekNumber === weeklyTopic.weekNumber)) {
      throw new InvalidArgumentError(`week ${weeklyTopic.weekNumber} already exists`);
    }

    return new LearningPlan(this.id, [...this.weeklyTopics, weeklyTopic]);
  }
}
