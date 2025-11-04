import { LearningGoal } from '../domain/LearningGoal';
import { LearningPlan } from '../domain/LearningPlan';
import { LearningPlanGenerator } from '../domain/LearningPlanGenerator';
import { LearningGoalDto } from '../dtos/LearningGoalDto';

export class CreateLearningPlanUseCase {
  constructor(private readonly planGenerator: LearningPlanGenerator) { }

  async execute(dto: LearningGoalDto): Promise<LearningPlan> {
    const goal = LearningGoal.fromPrimitives(dto.id, dto.topic, dto.durationWeeks);

    return this.planGenerator.generatePlan(goal);
  }

}
