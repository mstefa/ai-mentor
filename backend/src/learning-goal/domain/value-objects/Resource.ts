import { InvalidArgumentError } from '../../../shared/domain/errors/InvalidArgumentError';

export type ResourcePrimitives = {
  url: string;
  description?: string;
};

export class Resource {
  readonly url: string;
  readonly description?: string;

  constructor(url: string, description?: string) {
    this.ensureIsValidUrl(url);
    this.url = url;
    this.description = description;
  }

  toPrimitives(): ResourcePrimitives {
    return {
      url: this.url,
      description: this.description,
    };
  }

  private ensureIsValidUrl(url: string): void {
    if (!url) {
      throw new InvalidArgumentError(`The Resource url <${url}> is not valid`);
    }

    // Simple URL check: must start with http:// or https://
    const pattern = /^https?:\/\/.+/i;
    if (!pattern.test(url)) {
      throw new InvalidArgumentError(`The Resource url <${url}> must start with http:// or https://`);
    }
  }
}
