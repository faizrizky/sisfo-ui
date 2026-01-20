'use client'

import type { InferType } from 'yup'
import { useState } from 'react'
import { useForm, uuid } from '@tanstack/react-form'
import { FormField, Container } from '@sisfo-remake/ui/src'
import { updateStudentSchema } from '@/feat/student/schema'

export default function Page() {
  const [hide, setHide] = useState({ coffee: true })
  const [paths, setPaths] = useState<string[]>([])
  const [files, setFiles] = useState([{ id: '1', name: '(1)-export.pdf', path: '/some-path' }])
  const [loading, setLoading] = useState(false)
  const data: InferType<typeof updateStudentSchema> = updateStudentSchema.getDefault()

  // Form
  const form = useForm({
    defaultValues: { ...data },
    validators: {
      onSubmitAsync: updateStudentSchema,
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

          form.handleSubmit()
        }}
        form={form}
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
                type: 'number',
                name: 'number',
                label: 'Number',
                placeholder: 'Number',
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
                    value: '1',
                    label: 'Guitar',
                  },
                  {
                    value: '2',
                    label: 'Piano',
                  },
                  {
                    value: '3',
                    label: 'Drum Kit',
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
              {
                type: 'calendar',
                name: 'birthday',
                label: 'Birthday',
                placeholder: 'Birthday',
                required: true,
              },
              {
                type: 'textarea',
                name: 'address',
                label: 'Address',
                placeholder: 'Address',
                required: true,
              },
            ],
          },
          {
            column: 1,
            fields: [
              {
                type: 'file',
                name: 'file',
                label: 'File',
                required: true,
                files: files,
                loading,
                inputProps: {
                  multiple: true,
                  onChange: async (e) => {
                    if (e.target.files) {
                      const uploadedFiles: typeof files = []

                      for (const file of e.target.files) {
                        uploadedFiles.push({ id: uuid(), name: file.name, path: '' })
                      }

                      console.log(uploadedFiles)

                      setLoading(true)
                      setFiles((prev) => [...prev, ...uploadedFiles])

                      try {
                        await new Promise((res) => setTimeout(res, 3000))

                        const response = [{ path: '/autopath-1' }, { path: '/autopath-2' }]

                        // index = 0
                        // rafa = [3,1,2]
                        // ODE = [1,2,3]

                        // setFiles((prev) =>
                        //   // prev.map(item => i)
                        //   // prev.map((file, index) => ({
                        //   //   ...file,
                        //   //   path: file.path || `/autopath-${index}`,
                        //   // }))
                        // )
                      } catch (error) {
                        console.log(error)
                      } finally {
                        setLoading(false)
                      }
                    }
                  },
                },
                // initialPaths: [{ id: 1, name: '(1)-export.pdf' }],
                // onRemoveFile: async () => await new Promise((res) => setTimeout(res, 3000)),
                // onUploadFile: async (s) => {
                //   await new Promise((res) => setTimeout(res, 3000))

                //   return s
                // },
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
                  placeholderSearch: 'Search role...',
                  inputProps: { placeholder: 'Search role...' },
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
                  type: 'checkbox',
                  name: 'skills',
                  label: 'Skills',
                  required: true,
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
              ],
            },
          },
        ]}
      />
    </Container>
  )
}
