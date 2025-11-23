import type { FieldConfig } from '../types'
import { TextareaField } from './textarea-field'
import { TextField } from './text-field'
import { SelectField } from './select-field'
import { RadioField } from './radio-field'
import { DateField } from './date-field'
import { ComboboxField } from './combobox-field'
import { CheckboxField } from './checkbox-field'

type FieldType = FieldConfig['type']

const FIELD_REGISTRY: Record<FieldType, React.ComponentType<any>> = {
  text: TextField,
  email: TextField,
  password: TextField,
  number: TextField,
  tel: TextField,
  url: TextField,
  textarea: TextareaField,
  select: SelectField,
  combobox: ComboboxField,
  checkbox: CheckboxField,
  radio: RadioField,
  calendar: DateField,
}

export const getFieldComponent = (type: FieldType): React.ComponentType<any> => {
  const Component = FIELD_REGISTRY[type]

  if (!Component) {
    console.warn(`Unknown field type: "${type}", falling back to TextField`)
    return TextField
  }

  return Component
}
