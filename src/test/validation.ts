import { AnySchema } from 'yup';

/** Names of the fields `schema` rejects in `values`, in the order Yup reports them. Empty when the values are valid. */
export async function invalidFields(schema: AnySchema, values: object): Promise<string[]> {
  try {
    await schema.validate(values, { abortEarly: false });
    return [];
  } catch (error) {
    return (error as { inner: { path: string }[] }).inner.map((e) => e.path);
  }
}
