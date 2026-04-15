import type { FieldType } from '~/types/form'
import { VideoField } from '~/compounds/form/field/video-field'
import { TextareaField } from '~/compounds/form/field/textarea-field'
import { TextField } from '~/compounds/form/field/text-field'
import { SelectField } from '~/compounds/form/field/select-field'
import { RadioField } from '~/compounds/form/field/radio-field'
import { FileField } from '~/compounds/form/field/file-field'
import { DateSingleField } from '~/compounds/form/field/date-field'
import { ComboboxField } from '~/compounds/form/field/combobox-field'
import { CheckboxField } from '~/compounds/form/field/checkbox-field'

const FIELD_REGISTRY: Record<FieldType, React.ComponentType<any>> = {
  text: TextField,
  hidden: TextField,
  email: TextField,
  password: TextField,
  number: TextField,
  tel: TextField,
  url: TextField,
  file: TextField,
  /**
   * @TODO File should be separated with text field due to preview mode
   */
  files: FileField,
  textarea: TextareaField,
  select: SelectField,
  combobox: ComboboxField,
  checkbox: CheckboxField,
  radio: RadioField,
  calendar: DateSingleField,
  video: VideoField,
}

export const getFieldComponent = (type: FieldType): React.ComponentType<any> => {
  const Component = FIELD_REGISTRY[type]

  if (!Component) {
    console.warn(`Unknown field type: "${type}", falling back to TextField`)
    return TextField
  }

  return Component
}
