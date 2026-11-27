import { describe, expect, it } from 'vitest';

import { activitySchema } from './activity-schema.ts';

const invalidFields = async (values: object) => {
  try {
    await activitySchema.validate(values, { abortEarly: false });
    return [];
  } catch (error) {
    return (error as { inner: { path: string }[] }).inner.map((e) => e.path);
  }
};

describe('activity schema', () => {
  it('accepts a name and a whole price, 0 meaning free', async () => {
    expect(await invalidFields({ activityName: 'Judo', activityPrice: 0 })).toEqual([]);
  });

  it.each([-5, 2.5, ''])('rejects the price %s', async (price) => {
    expect(await invalidFields({ activityName: 'Judo', activityPrice: price })).toEqual(['activityPrice']);
  });

  it('rejects a blank name', async () => {
    expect(await invalidFields({ activityName: '  ', activityPrice: 10 })).toEqual(['activityName']);
  });
});
