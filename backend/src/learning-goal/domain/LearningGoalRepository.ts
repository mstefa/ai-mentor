import { Nullable } from '../../shared/domain/Nullable';
import { Uuid } from '../../shared/domain/value-objects/Uuid';
import { LearningGoal } from './LearningGoal';

export interface LearningGoalRepository {
  save(goal: LearningGoal): Promise<void>;
  search(id: Uuid): Promise<Nullable<LearningGoal>>;
}
