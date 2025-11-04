import { InvalidArgumentError } from '../../../shared/domain/errors/InvalidArgumentError';
import { Resource, ResourcePrimitives } from './Resource';
import { Topic } from './Topic';

export type WeeklyTopicPrimitives = {
  weekNumber: number;
  topic: string;
  resources: ResourcePrimitives[];
};

export class WeeklyTopic {
  readonly weekNumber: number;
  readonly topic: Topic;
  readonly resources: Resource[];

  constructor(weekNumber: number, topic: Topic, resources: Resource[] = []) {
    this.ensureWeekNumber(weekNumber);
    this.weekNumber = weekNumber;
    this.topic = topic;
    this.resources = resources;
  }

  toPrimitives(): WeeklyTopicPrimitives {
    return {
      weekNumber: this.weekNumber,
      topic: this.topic.value,
      resources: this.resources.map(r => r.toPrimitives()),
    };
  }

  static fromPrimitives(p: WeeklyTopicPrimitives): WeeklyTopic {
    return new WeeklyTopic(
      p.weekNumber,
      new Topic(p.topic),
      p.resources.map(r => new Resource(r.url, r.description))
    );
  }

  private ensureWeekNumber(n: number): void {
    if (!Number.isInteger(n) || n < 1) {
      throw new InvalidArgumentError(`The weekNumber <${n}> must be an integer >= 1`);
    }
  }
}
