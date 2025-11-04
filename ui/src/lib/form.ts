import type * as Yup from 'yup'
import type { InputControllerProps } from '@/form/type'

type FieldEntriesType = keyof InputControllerProps

type ValueType<Type extends FieldEntriesType> = 'value' extends keyof InputControllerProps[Type]
  ? InputControllerProps[Type]['value']
  : unknown

function createEntry<
  const Label,
  const Entry,
  Type extends FieldEntriesType,
  Value = ValueType<Type>,
>(
  label: Label,
  entry: Entry,
  type?: Type,
  value?: Value,
  options?: { value: string; label: string }[]
) {
  return {
    label,
    entry,
    type: type ?? 'text',
    value: value ?? '',
    options: options ?? [],
  }
}

function fromEntries<T extends Yup.AnySchema>(
  arr: { entry: string; value: unknown }[]
): Yup.InferType<T> {
  return Object.fromEntries(arr.map(({ entry, value }) => [entry, value]))
}

export { createEntry, fromEntries }
