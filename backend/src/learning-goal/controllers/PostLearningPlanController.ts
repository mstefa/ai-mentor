import { Request, Response } from 'express';
import httpStatus from 'http-status';

import { Controller } from '../../shared/infrastructure/Controller';
import { CreateLearningPlanUseCase } from '../application/CreateLearningPlanUseCase';
import { LearningGoalDto } from '../dtos/LearningGoalDto';

type CreateLearningPlanRequest = Request & {
  body: LearningGoalDto;
};

export class PostLearningPlanController extends Controller {
  constructor(private readonly createLearningPlan: CreateLearningPlanUseCase) {
    super();
  }

  async run(req: CreateLearningPlanRequest, res: Response): Promise<void> {

    try {
      const plan = await this.createLearningPlan.execute(req.body);

      res.status(httpStatus.OK).json(plan.toPrimitives());
    } catch (error) {
      this.errorHandling(error, res);
    }
  }
}
