// eslint-disable-next-line import/no-unresolved
import { v4 as uuidV4 } from 'uuid';

import { Uuid } from '../domain/value-objects/Uuid';

export const generateUuid = (): Uuid => {
  return new Uuid(uuidV4());
};
