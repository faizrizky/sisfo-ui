'use client'

import type { InferType } from 'yup'
import type { FieldOption } from '@sisfo-remake/ui/types'
import { useState } from 'react'
import { useForm, useStore } from '@tanstack/react-form'
import {
  FormField,
  Container,
  Modal,
  VideoDefault,
  FieldPreviewToolbar,
} from '@sisfo-remake/ui/src'
import { Badge } from '@sisfo-remake/ui'
import { updateStudentSchema } from '@/feat/student/schema'
import { default as dummy } from '@/dummy.json'

async function getStackKind(stackId: number) {
  await new Promise((resolve) => setTimeout(resolve, 200))
  return (
    dummy.stacks
      .find((stack) => stack.id === stackId)
      ?.kind.map(({ id, name }) => ({ value: `${id}`, label: name })) ?? []
  )
}

async function getStackType(kindId: number) {
  await new Promise((resolve) => setTimeout(resolve, 200))
  return dummy.stacks
    .map((stack) => stack.kind)
    .flat()
    .map((item) => item.type)
    .flat()
    .filter((type) => type.kindId === kindId)
    .map(({ id, name }) => ({ value: `${id}`, label: name }))
}

export default function Page() {
  const [hide, setHide] = useState({ coffee: true })
  const [modalId, setModalId] = useState('')
  const [stackKind, setStackKind] = useState<FieldOption[]>([])
  const [stackType, setStackType] = useState<FieldOption[]>([])
  const [loading, setLoading] = useState(false)
  const data: InferType<typeof updateStudentSchema> = updateStudentSchema.getDefault()
  const stacks = dummy.stacks.map(({ id, name }) => ({ value: `${id}`, label: name })) ?? []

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

  const { kindId } = useStore(form.store, (store) => ({
    kindId: store.values.kindId,
  }))

  return (
    <Container>
      <FormField
        onSubmit={(e) => {
          e.preventDefault()

          form.handleSubmit()
        }}
        form={form}
        cancel={{
          // 1. Default
          // asChild: false,
          children: 'Batal',
          onClick: () => {
            form.reset()

            setStackType([])
          },

          // 2. Uncontrolled - Using ModalCancel trigger
          // asChild: true,
          // children: <ModalCancel>Cancel</ModalCancel>,

          // 3. Controlled - Custom trigger
          // asChild: true,
          // children: (
          //   <ModalCancel trigger={{ asChild: true }}>
          //     <Button variant='destructive'>Cancel</Button>
          //   </ModalCancel>
          // ),
        }}
        groups={[
          {
            title: 'Informasi Detail',
            fields: [
              {
                type: 'text',
                name: 'badge',
                label: 'Badge',
                previewRender: (value) => <Badge variant='attention-outline'>{value}</Badge>,
              },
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
                withCopyText: true,
                inlineButtonProps: {
                  children: 'Inline Button',
                },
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
                  {
                    value: '4',
                    label: 'Classical Violin Music',
                  },
                  {
                    value: '5',
                    label: 'Apple',
                  },
                  {
                    value: '6',
                    label: 'My app project',
                  },
                  {
                    value: '7',
                    label: 'Pineapple',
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
                type: 'files',
                name: 'files',
                label: 'Files',
                required: true,
                onUploadFile: async (config) => {
                  await new Promise((res) => setTimeout(res, 3000))

                  return config.map(({ url, ...rest }, index) => ({
                    // url: "http://minio-api"
                    // path: "temp/5fs392983e"
                    ...rest,
                    url: url || `http://minio-api-badiklat/some-path-${index + 1}`,
                  }))
                },
                inputProps: {
                  accept: '',
                  multiple: false,
                },
              },
              {
                type: 'files',
                name: 'media',
                label: 'Media',
                required: true,
                withFilesPreview: true,
                renderPreviewToolbar: (props) => <FieldPreviewToolbar {...props} />,
                renderPreviewVideo: (url, ref) => <VideoDefault ref={ref} src={url} controls />,
                onUploadFile: (config) => {
                  console.log(config)
                  return config
                },
                // onUploadFile: async (config) => {
                //   await new Promise((res) => setTimeout(res, 3000))

                //   return config
                //   // return config.map(({ url, ...rest }, index) => ({
                //   //   // url: "http://minio-api"
                //   //   // path: "temp/5fs392983e"
                //   //   ...rest,
                //   //   url: url || `http://minio-api-badiklat/some-path-${index + 1}`,
                //   // }))
                // },
                inputProps: {
                  accept: 'video/*,image/*',
                  multiple: true,
                },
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
          {
            title: 'Choose your stack',
            column: 1,
            fields: [
              {
                type: 'combobox',
                name: 'stackId',
                label: 'Stack',
                options: stacks,
                triggerProps: { disabled: loading },
                required: false,
                defaultPrevented: !!kindId,
                onPreventDefault: setModalId,
                listeners: {
                  onMount: async ({ value }) => {
                    if (typeof value === 'string' && value) {
                      setLoading(true)

                      setStackKind(await getStackKind(+value))
                      setLoading(false)
                    }
                  },
                  onChange: async ({ value }) => {
                    setStackKind([])
                    setStackType([])

                    form.setFieldValue('kindId', '')
                    form.setFieldValue('typeId', '')

                    if (typeof value === 'string' && value) {
                      setLoading(true)

                      setStackKind(await getStackKind(+value))
                      setLoading(false)
                    }
                  },
                },
              },
              {
                type: 'combobox',
                name: 'kindId',
                label: 'Role',
                options: stackKind,
                required: false,
                triggerProps: { disabled: loading || !stackKind.length },
                listeners: {
                  onMount: async ({ value }) => {
                    if (typeof value === 'string' && value) {
                      setLoading(true)

                      setStackType(await getStackType(+value))
                      setLoading(false)
                    }
                  },
                  onChange: async ({ value }) => {
                    setStackType([])
                    form.setFieldValue('typeId', '')

                    if (typeof value === 'string' && value) {
                      setLoading(true)

                      setStackType(await getStackType(+value))
                      setLoading(false)
                    }
                  },
                },
              },
              {
                type: 'combobox',
                name: 'typeId',
                label: 'Preffered',
                options: stackType,
                required: false,
                triggerProps: { disabled: loading || !stackType.length },
              },
            ],
          },
        ]}
      />
      <Modal
        root={{
          open: !!modalId,
          onOpenChange: (value) => {
            if (!value) {
              setModalId('')
            }
          },
        }}
        title={{ children: 'Confirmation modal' }}
        description={{
          children: `Changing your stack will reset kind and type of your stack.`,
        }}
        cancel={{ onClick: () => setModalId('') }}
        submit={{
          children: 'Continue',
          onClick: () => {
            form.setFieldValue('stackId', modalId)
            setModalId('')
          },
        }}
      />
    </Container>
  )
}
