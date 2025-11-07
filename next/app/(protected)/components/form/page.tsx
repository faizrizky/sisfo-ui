'use client'

import type { InferType } from 'yup'
import { useState } from 'react'
import { formOptions } from '@tanstack/react-form'
import { FormField } from '$/components/form'
import { Container } from '$/components/container'
import { yup } from '@/lib/utils'

const schema = yup.object().shape({
  fullName: yup.string().default<string>('').required('Fullname is required'),
  email: yup.string().default<string>('').required('Fullname is required'),
  password: yup.string().default<string>('').required('Password is required'),
  gender: yup.string().default<string>('2').required('Gender is required'),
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
})

export default function Page() {
  const [hide, setHide] = useState({
    coffee: true,
  })

  const data: InferType<typeof schema> = schema.getDefault()
  const option = formOptions({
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
      <div className='bg-background p-6'>
        <FormField
          // config={{ invalidFieldset: true }}
          option={option}
          groups={[
            {
              title: 'Informasi Detail',
              fields: [
                {
                  type: 'text',
                  name: 'fullName',
                  label: 'Full Name',
                  placeholder: 'Yow',
                  description: 'www',
                },
                {
                  type: 'text',
                  name: 'email',
                  label: 'Email',
                  placeholder: 'email',
                },
                {
                  type: 'password',
                  name: 'password',
                  label: 'Password',
                  placeholder: 'Password',
                },
                {
                  type: 'number',
                  name: 'music',
                  label: 'Music',
                  placeholder: 'Hellow',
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
                },
                {
                  type: 'calendar-date',
                  name: 'birthday',
                  label: 'Birthday',
                  // options: [],
                },
              ],
            },
          ]}
          submit={{ children: 'Simpan' }}
        />
      </div>
    </Container>
  )
}
