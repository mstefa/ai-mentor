import validate from 'uuid-validate';

import { generateUuid } from '../../../src/shared/utils/uuidGenerator';

describe('UuidGenerator', () => {
  it('should generate a valid UUID v4', () => {
    const uuid = generateUuid();

    expect(uuid).toBeDefined();
    expect(uuid.value).toBeDefined();
    expect(validate(uuid.value)).toBe(true);
  });

  it('should generate unique UUIDs', () => {
    const uuid1 = generateUuid();
    const uuid2 = generateUuid();

    expect(uuid1.value).not.toBe(uuid2.value);
  });
});
