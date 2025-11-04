import httpStatus from 'http-status';

import DomainError from '../../../shared/domain/errors/DomainError';

export class OpenAIError extends DomainError {
  constructor(message: string) {
    super(message, httpStatus.SERVICE_UNAVAILABLE);
  }
}
