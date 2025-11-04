import type * as Yup from 'yup'
import type { InputControllerProps } from '@/form/type'

type FieldEntriesType = keyof InputControllerProps

type ValueType<Type extends FieldEntriesType> = 'value' extends keyof InputControllerProps[Type]
  ? InputControllerProps[Type]['value']
  : unknown

function createEntry<
  Label extends string,
  Entry extends string,
  Type extends FieldEntriesType,
  Value = ValueType<Type>,
  Options = { value: string; label: string }[],
>(label: Label, entry: Entry, type?: Type, value?: Value, options?: Options) {
  return {
    label,
    entry,
    type: type! ?? 'text',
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
