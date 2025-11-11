'use client'

import type { InferType } from 'yup'
import { useState } from 'react'
import { useForm } from '@tanstack/react-form'
import { FormField } from '@sisfo-remake/ui/form'
import { Container } from '@sisfo-remake/ui/container'
import { yup } from '@/lib/utils'

const schema = yup.object().shape({
  fullName: yup.string().default<string>('').required('Fullname is required'),
  email: yup.string().default<string>('').required('Fullname is required'),
  password: yup.string().default<string>('').required('Password is required'),
  gender: yup.string().default<string>('').required('Gender is required'),
  music: yup.string().default<string>('').required('Music is required'),
  role: yup.string().default<string>('').required('Role is required'),
  coffee: yup.string().when('gender', {
    is: '1',
    then: (schema) => schema.required('This field is required'),
    otherwise: (schema) => schema,
  }),
  skills: yup
    .array()
    .of(yup.string().required())
    .min(1, 'Required min 1')
    .default([])
    .required('Hobby is required'),
  birthday: yup
    .date()
    .default(new Date())
    .transform((value: Date, originalValue: string) => (originalValue ? value : null))
    .required('Birthdate is required'),
  profile: yup
    .array()
    .of(
      yup.object().shape({
        name: yup.string().required('Name is required').default<string>(''),
        role: yup.string().required('Role is required').default<string>(''),
      })
    )
    .min(1, 'Minimum 1')
    .required('Required')
    .default([]),
})

export default function Page() {
  const [hide, setHide] = useState({
    coffee: true,
  })

  const data: InferType<typeof schema> = schema.getDefault()
  const form = useForm({
    defaultValues: data,
    validators: {
      onSubmitAsync: schema,
    },
    onSubmit: async ({ value }) => {
      await new Promise((resolve) => setTimeout(resolve, 200))
      console.log(value)
    },
  })

  return (
    <Container>
      <FormField
        onSubmit={(e) => {
          e.preventDefault()
          void form.handleSubmit()
        }}
        form={form}
        column={2}
        groups={[
          {
            title: 'Informasi Detail',
            fields: [
              {
                type: 'text',
                name: 'fullName',
                label: 'Full Name',
                placeholder: 'Yow',
                required: true,
              },
              {
                type: 'text',
                name: 'email',
                label: 'Email',
                placeholder: 'email',
                required: true,
              },
              {
                type: 'password',
                name: 'password',
                label: 'Password',
                placeholder: 'Password',
                required: true,
              },
              {
                type: 'combobox',
                name: 'music',
                label: 'Music',
                options: [
                  {
                    value: 'guitar',
                    label: 'Guitar',
                  },
                  {
                    value: 'piano',
                    label: 'Piano',
                  },
                  {
                    value: 'drum',
                    label: 'Drum',
                  },
                ],
                required: true,
              },
              {
                type: 'radio',
                name: 'gender',
                label: 'Gender',
                options: [
                  {
                    value: '1',
                    label: 'Male',
                  },
                  {
                    value: '2',
                    label: 'Female',
                  },
                ],
                listeners: {
                  onChange: ({ value, fieldApi }) => {
                    if (value !== '1') {
                      fieldApi.form.resetField('coffee')
                    }

                    setHide((prev) => ({ ...prev, coffee: value !== '1' }))
                  },
                },
                required: true,
              },
              {
                type: 'radio',
                name: 'coffee',
                label: 'Like coffee?',
                hide: hide.coffee,
                options: [
                  {
                    value: '1',
                    label: 'Yes',
                  },
                  {
                    value: '2',
                    label: 'No',
                  },
                ],
                required: true,
              },
              {
                type: 'checkbox',
                name: 'skills',
                label: 'Skills',
                options: [
                  {
                    value: 'javascript',
                    label: 'Javascript',
                  },
                  {
                    value: 'swift',
                    label: 'Swift',
                  },
                  {
                    value: 'flutter',
                    label: 'Flutter',
                  },
                ],
                required: true,
              },
              {
                type: 'select',
                name: 'role',
                label: 'Role',
                placeholder: 'Select role...',
                options: [
                  {
                    value: '1',
                    label: 'Admin',
                  },
                  {
                    value: '2',
                    label: 'Instructor',
                  },
                  {
                    value: '3',
                    label: 'Trainee',
                  },
                ],
                required: true,
              },
            ],
          },
          {
            title: 'Profil Pengguna',
            table: {
              name: 'profile',
              fields: [
                {
                  type: 'text',
                  name: 'name',
                  label: 'Name',
                  placeholder: 'Enter name',
                },
                {
                  type: 'combobox',
                  name: 'role',
                  label: 'Role',
                  placeholder: 'Select role...',
                  commandInput: { placeholder: 'Search role...' },
                  options: [
                    {
                      value: '1',
                      label: 'Admin',
                    },
                    {
                      value: '2',
                      label: 'Instructor',
                    },
                    {
                      value: '3',
                      label: 'Trainee',
                    },
                  ],
                },
              ],
              // [{ value: 'sss', label: 'sss' }],
            },
          },
        ]}
      />
    </Container>
  )
}
