import { LearningGoal } from './LearningGoal';
import { LearningPlan } from './LearningPlan';

export interface LearningPlanGenerator {
  generatePlan(goal: LearningGoal): Promise<LearningPlan>;
}
