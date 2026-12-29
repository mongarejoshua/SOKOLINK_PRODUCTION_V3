import { zodResolver } from '@hookform/resolvers/zod';
import {
  useForm,
  type FieldValues,
  type UseFormProps,
  type UseFormReturn,
} from 'react-hook-form';
import type { ZodType } from 'zod';

export function useValidatedForm<
  TFieldValues extends FieldValues,
  TContext = undefined,
  TTransformedValues extends FieldValues = TFieldValues,
>(
  schema: ZodType<TTransformedValues, TFieldValues>,
  options?: Omit<
    UseFormProps<TFieldValues, TContext, TTransformedValues>,
    'resolver'
  >,
): UseFormReturn<TFieldValues, TContext, TTransformedValues> {
  return useForm<TFieldValues, TContext, TTransformedValues>({
    ...options,
    resolver: zodResolver(schema),
  });
}
