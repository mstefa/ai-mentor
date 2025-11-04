import { Nullable } from '../../shared/domain/Nullable';
import { Uuid } from '../../shared/domain/value-objects/Uuid';
import { LearningGoal } from '../domain/LearningGoal';
import { LearningGoalRepository } from '../domain/LearningGoalRepository';

export class InMemoryLearningGoalRepository implements LearningGoalRepository {
  private readonly items = new Map<string, LearningGoal>();

  async save(goal: LearningGoal): Promise<void> {
    this.items.set(goal.id.value, goal);
  }

  async search(id: Uuid): Promise<Nullable<LearningGoal>> {
    return this.items.get(id.value) ?? null;
  }
}
