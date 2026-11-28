import { QueryKey, useMutation, useQueryClient } from '@tanstack/react-query';
import i18n from 'i18next';

import { toastError, toastSuccess } from '../utils/toast.ts';

type MessageKey<Variables> = string | ((variables: Variables) => string);

interface ResourceMutationOptions<Variables, Result> {
  mutationFn: (variables: Variables) => Promise<Result>;
  /** Key prefixes of everything the change makes stale; all are refetched before the success toast. */
  invalidate: QueryKey[];
  /** Translation key (or a function of the variables) for the success toast. */
  success: MessageKey<Variables>;
  /** Translation key for the failure toast. Default: "Error, try again". */
  error?: MessageKey<Variables>;
}

const resolve = <Variables>(key: MessageKey<Variables>, variables: Variables) =>
  i18n.t(typeof key === 'function' ? key(variables) : key);

/** A write to the backend: invalidates by prefix on success and reports the outcome in a toast either way. */
export function useResourceMutation<Variables, Result>({
  mutationFn,
  invalidate,
  success,
  error = 'Error, try again',
}: ResourceMutationOptions<Variables, Result>) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn,
    onSuccess: async (_, variables) => {
      await Promise.all(invalidate.map((key) => queryClient.invalidateQueries(key)));
      toastSuccess(resolve(success, variables));
    },
    onError: (_, variables) => toastError(resolve(error, variables)),
  });
}
