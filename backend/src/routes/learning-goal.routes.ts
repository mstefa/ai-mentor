import { Request, Response, Router } from 'express';
import { body } from 'express-validator';

import { DependencyContainer } from '../DependencyInjectionContainer';
import { validateReqSchema } from '.';

export const register = (router: Router) => {
  const DIContainer = DependencyContainer.getInstance();

  const reqPostLearningPlanSchema = [
    body('id').exists().isUUID().withMessage('id must be a valid UUID'),
    body('topic').exists().isString().isLength({ min: 3, max: 100 })
      .withMessage('topic must be a string between 3 and 100 characters'),
    body('durationWeeks').exists().isInt({ min: 1, max: 156 })
      .withMessage('durationWeeks must be an integer between 1 and 156')
  ];

  router.post(
    '/learning-plan',
    reqPostLearningPlanSchema,
    validateReqSchema,
    (req: Request, res: Response) => DIContainer.postLearningPlanController.run(req, res)
  );
};
