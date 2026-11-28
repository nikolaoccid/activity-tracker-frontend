import { describe, expect, it } from 'vitest';

import { invalidFields } from '../../../test/validation.ts';
import { activitySchema } from './activity-schema.ts';

describe('activity schema', () => {
  it('accepts a name and a whole price, 0 meaning free', async () => {
    expect(await invalidFields(activitySchema, { activityName: 'Judo', activityPrice: 0 })).toEqual([]);
  });

  it.each([-5, 2.5, ''])('rejects the price %s', async (price) => {
    expect(await invalidFields(activitySchema, { activityName: 'Judo', activityPrice: price })).toEqual([
      'activityPrice',
    ]);
  });

  it('rejects a blank name', async () => {
    expect(await invalidFields(activitySchema, { activityName: '  ', activityPrice: 10 })).toEqual(['activityName']);
  });
});
