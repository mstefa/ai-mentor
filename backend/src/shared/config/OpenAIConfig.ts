import { InvalidArgumentError } from '../domain/errors/InvalidArgumentError';

export class OpenAIConfig {

  constructor(
    readonly apiKey: string,
    readonly model: string = 'gpt-4-0125-mini',
    readonly temperature: number = 0.7,
    readonly maxTokens: number = 2048
  ) {

    this.ensureValidConfig();
  }

  private ensureValidConfig(): void {
    if (!this.apiKey) {
      throw new InvalidArgumentError('OpenAI API key is required');
    }
    if (!this.model) {
      throw new InvalidArgumentError('OpenAI model name is required');
    }
    if (this.temperature < 0 || this.temperature > 2) {
      throw new InvalidArgumentError('Temperature must be between 0 and 2');
    }
    if (this.maxTokens < 1 || this.maxTokens > 4096) {
      throw new InvalidArgumentError('Max tokens must be between 1 and 4096');
    }
  }
}
