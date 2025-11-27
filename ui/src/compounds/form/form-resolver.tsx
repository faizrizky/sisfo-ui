'use no memo'

import type { FieldConfig } from '~/types/form'
import type { AnyFieldApi } from '@tanstack/react-form'
import { omit } from '~/lib/utils'
import { getFieldComponent } from '~/compounds/form/field/registry'

interface FormResolverProps {
  field: AnyFieldApi
  config: FieldConfig
  isViewMode: boolean
}

export const FormResolver: React.FC<FormResolverProps> = ({ field, config, isViewMode }) => {
  const isInvalid = field.state.meta.isTouched && !field.state.meta.isValid
  const FieldComponent = getFieldComponent(config.type)

  return (
    <FieldComponent
      field={field}
      isInvalid={isInvalid}
      isViewMode={isViewMode}
      type={config.type}
      // Without common props
      {...omit(config, ['type', 'name', 'hide', 'listeners'])}
    />
  )
}
