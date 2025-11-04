'use client'

import { useEffect } from 'react'
import { Plus, X } from 'lucide-react'
import { useStore } from '@tanstack/react-form'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@sisfo-remake/ui/table'
import { createEntry, fromEntries } from '@sisfo-remake/ui/lib/form'
import { useAppForm } from '@sisfo-remake/ui/hooks/useAppForm'
import { Container } from '@sisfo-remake/ui/container'
import { Button } from '@sisfo-remake/ui/button'
import { cn, yup } from '@/lib/utils'

function FormPage() {
  const fields = [
    createEntry('Avatar', 'avatar', 'avatar', ''),
    createEntry('Password', 'password', 'password', ''),
    createEntry('Fullname', 'fullname', 'text', ''),
    createEntry('Address', 'address', 'textarea', ''),
    createEntry('Gender', 'gender', 'radio', '', [
      { value: '1', label: 'Male' },
      { value: '2', label: 'Female' },
    ]),
    createEntry('Role', 'role', 'select', '', [
      { value: '1', label: 'Developer' },
      { value: '2', label: 'Admin' },
      { value: '3', label: 'Trainee' },
    ]),
    createEntry('Birthdate', 'birthdate', 'date', ''),
    createEntry('Date Range', 'dateRange', 'date-range', {
      from: new Date(2025, 9, 1),
      to: new Date(2025, 9, 5),
    }),
    createEntry('Optional Input', 'optionalInput', 'text', ''),
    createEntry(
      'Hobby',
      'hobby',
      'checkbox',
      ['Cooking'],
      [
        { value: 'Cooking', label: 'Cooking' },
        { value: 'Reading Book', label: 'Reading Book' },
        { value: 'Listening Music', label: 'Listening Music' },
        { value: 'Playing Games', label: 'Playing Games' },
        { value: 'Soccer', label: 'Soccer' },
      ]
    ),
    // @ts-expect-error ignore type table, its custom type
    createEntry('arrayOfObject', 'arrayOfObject', 'table', [
      {
        name: '',
        gender: '',
      },
      {
        name: '',
        gender: '',
      },
    ]),
  ]

  const schema = yup.object().shape({
    avatar: yup.mixed<File>().required('Avatar is required'),
    fullname: yup.string().required('Fullname is required'),
    password: yup.string().required('Password is required'),
    address: yup.string().required('Address is required'),
    gender: yup.string().required('Gender is required'),
    role: yup.string().required('Role is required'),
    birthdate: yup
      .date()
      .transform((value: Date, originalValue: string) => (originalValue ? value : null))
      .required('Birthdate is required'),
    dateRange: yup
      .object()
      .shape({
        from: yup.date().required('From is required'),
        to: yup.date().required('To is required'),
      })
      .transform((value: { from: Date; to: Date }) =>
        value instanceof Object && value.from && value.to ? value : null
      )
      .required('Date Range is required'),
    optionalInput: yup.string().when('role', {
      is: '1',
      then: (schema) => schema.required('Required'),
      otherwise: (schema) => schema,
    }),
    hobby: yup
      .array()
      .of(yup.string().required())
      .min(1, 'Required min 1')
      .required('Hobby is required'),
    arrayOfObject: yup
      .array()
      .of(
        yup.object().shape({
          name: yup.string().required('Name is required'),
          gender: yup.string().required('Gender is required'),
        })
      )
      .min(1, 'Minimum 1')
      .required('Required'),
  })

  const defaultValues = fromEntries<typeof schema>([...fields])

  const form = useAppForm({
    defaultValues,
    validators: {
      onSubmitAsync: schema,
    },
    onSubmit: async ({ value }) => {
      await new Promise((resolve) => setTimeout(resolve, 5000))
      console.log(value)
    },
  })

  const selectedRole = useStore(form.store, (state) => state.values.role)

  const getFileFromUrl = async (url: URL, name = 'File', type = 'image/jpeg') => {
    const response = await fetch(url)
    const data = await response.blob()
    return new File([data], name, {
      type: data.type || type,
    })
  }

  // example convert url to file
  useEffect(() => {
    const getFile = async () => {
      const file = await getFileFromUrl(
        new URL(
          'https://images.pexels.com/photos/417173/pexels-photo-417173.jpeg?cs=srgb&dl=pexels-pixabay-417173.jpg&fm=jpg'
        )
      )
      return form.setFieldValue('avatar', file)
    }

    void getFile()
  }, [form])

  const isSubmitting = useStore(form.store, (state) => state.isSubmitting)

  return (
    <Container>
      <form
        className='bg-background space-y-6 p-6'
        onSubmit={(e) => {
          e.preventDefault()
          void form.handleSubmit()
        }}
      >
        <form.AppField key='avatar' name='avatar'>
          {(field) => {
            return (
              <field.Label label=''>
                <field.InputController
                  id={field.name}
                  name={field.name}
                  type='avatar'
                  value={field.state.value}
                  onChange={(val) => field.handleChange(val!)}
                  description={
                    <div className='mt-2 w-[100px] text-center'>
                      <div className='font-bold text-[#00C15C]'>Unggah Foto</div>
                      <div>Maks. 2 MB</div>
                    </div>
                  }
                />
              </field.Label>
            )
          }}
        </form.AppField>

        <form.AppField key='password' name='password'>
          {(field) => {
            return (
              <field.Label
                label='Password'
                htmlFor='password'
                description='at least 8 characters long, mix of uppercase and lowercase letters, numbers, and symbols'
              >
                <field.InputController
                  id={field.name}
                  name={field.name}
                  type='password'
                  placeholder='Password'
                  value={field.state.value}
                  onChange={(e) => field.handleChange(e.target.value)}
                />
              </field.Label>
            )
          }}
        </form.AppField>

        <form.AppField key='fullname' name='fullname'>
          {(field) => {
            return (
              <field.Label htmlFor='fullname' label='FullName' required>
                <field.InputController
                  id={field.name}
                  name={field.name}
                  type='text'
                  placeholder='FullName'
                  value={field.state.value}
                  onChange={(e) => field.handleChange(e.target.value)}
                />
              </field.Label>
            )
          }}
        </form.AppField>

        <form.AppField key='address' name='address'>
          {(field) => {
            return (
              <field.Label htmlFor='address' label='Address' required>
                <field.InputController
                  id={field.name}
                  name={field.name}
                  type='textarea'
                  placeholder='Address'
                  value={field.state.value}
                  onChange={(e) => field.handleChange(e.target.value)}
                />
              </field.Label>
            )
          }}
        </form.AppField>

        <form.AppField key='gender' name='gender'>
          {(field) => {
            return (
              <field.Label htmlFor='gender' label='Gender' surpressHtmlForInput required>
                <field.InputController
                  type='radio'
                  id={field.name}
                  name={field.name}
                  options={[
                    { value: '1', label: 'Male' },
                    { value: '2', label: 'Female' },
                  ]}
                  value={field.state.value}
                  onValueChange={(val) => field.handleChange(val)}
                />
              </field.Label>
            )
          }}
        </form.AppField>

        <form.AppField
          key='role'
          name='role'
          listeners={{
            onChange: ({ value, fieldApi }) => {
              if (value !== '1') {
                fieldApi.form.resetField('optionalInput')
              }
            },
          }}
        >
          {(field) => {
            return (
              <field.Label htmlFor='role' label='Role' required>
                <field.InputController
                  id='role'
                  name='role'
                  type='select'
                  popoverTrigger={{ id: 'role' }}
                  items={[
                    { value: '1', label: 'Developer' },
                    { value: '2', label: 'Admin' },
                    { value: '3', label: 'Trainee' },
                  ]}
                  selected={field.state.value}
                  onSelect={(val) => field.handleChange(val as string)}
                />
              </field.Label>
            )
          }}
        </form.AppField>

        <form.AppField key='birthdate' name='birthdate'>
          {(field) => {
            return (
              <field.Label htmlFor='birthdate' label='Birthdate' required>
                <field.InputController
                  id='birthdate'
                  name='birthdate'
                  type='date'
                  selected={field.state.value}
                  onSelect={(val) => field.handleChange(val!)}
                  disabledDate={{ after: new Date() }}
                />
              </field.Label>
            )
          }}
        </form.AppField>

        <form.AppField key='dateRange' name='dateRange'>
          {(field) => {
            return (
              <field.Label htmlFor='dateRange' label='dateRange' required>
                <field.InputController
                  id='dateRange'
                  name='dateRange'
                  type='date-range'
                  selected={field.state.value}
                  onSelect={(val) => field.handleChange(val as { from: Date; to: Date })}
                />
              </field.Label>
            )
          }}
        </form.AppField>

        <form.AppField name='hobby'>
          {(field) => {
            return (
              <field.Label htmlFor='hobby' label='Hobby' surpressHtmlForInput required>
                <field.InputController
                  type='checkbox'
                  id={field.name}
                  name={field.name}
                  checked={field.state.value}
                  onCheckedChange={(val) => field.handleChange(val)}
                  options={[
                    { value: 'Cooking', label: 'Cooking' },
                    { value: 'Reading Book', label: 'Reading Book' },
                    { value: 'Listening Music', label: 'Listening Music' },
                    { value: 'Playing Games', label: 'Playing Games' },
                    { value: 'Soccer', label: 'Soccer' },
                  ]}
                  className='grid grid-cols-1 gap-1.5 md:grid-cols-2 lg:w-1/2'
                />
              </field.Label>
            )
          }}
        </form.AppField>

        <form.AppField key='optionalInput' name='optionalInput'>
          {(field) => {
            return (
              <field.Label
                htmlFor='optionalInput'
                label='OptionalInput'
                required={selectedRole === '1'}
                hidden={selectedRole !== '1'}
              >
                <field.InputController
                  type='text'
                  value={field.state.value}
                  onChange={(e) => field.handleChange(e.target.value)}
                  placeholder='optionalInput'
                  id='optionalInput'
                  name='optionalInput'
                />
              </field.Label>
            )
          }}
        </form.AppField>

        <form.AppField key='arrayOfObject' name='arrayOfObject' mode='array'>
          {(field) => {
            const isTouched = field.state.meta.isTouched
            const errorMessage = field.state.meta.errors?.[0]?.message
            const isError = isTouched && !!errorMessage
            const value = field.state.value || []

            return (
              <field.Label htmlFor='arrayOfObject' label='arrayOfObject' surpressHtmlForInput>
                <div className='overflow-y-auto'>
                  <Table
                    className={cn({
                      'border-destructive border-separate border-spacing-0 rounded-md border':
                        isError,
                    })}
                  >
                    <TableHeader className='bg-muted border-b'>
                      <TableRow>
                        <TableHead className='w-1/2 min-w-64'>Name</TableHead>
                        <TableHead className='w-1/2 min-w-32'>Gender</TableHead>
                        <TableHead className='w-16'>Action</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {value.map((_, index) => {
                        return (
                          <TableRow key={index}>
                            <TableCell>
                              <form.AppField
                                key={`arrayOfObject[${index}].name`}
                                name={`arrayOfObject[${index}].name`}
                                mode='value'
                              >
                                {(subField) => {
                                  return (
                                    <field.Label label=''>
                                      <field.InputController
                                        id={`arrayOfObject[${index}].name`}
                                        name={`arrayOfObject[${index}].name`}
                                        type='text'
                                        value={subField.state.value}
                                        onChange={(e) => subField.handleChange(e.target.value)}
                                      />
                                    </field.Label>
                                  )
                                }}
                              </form.AppField>
                            </TableCell>

                            <TableCell>
                              <form.AppField
                                key={`arrayOfObject[${index}].gender`}
                                name={`arrayOfObject[${index}].gender`}
                                mode='value'
                              >
                                {(subField) => {
                                  return (
                                    <field.Label label=''>
                                      <field.InputController
                                        type='radio'
                                        id={subField.name}
                                        name={subField.name}
                                        value={subField.state.value}
                                        onValueChange={(val) => subField.handleChange(val)}
                                        options={[
                                          { value: '1', label: 'Male' },
                                          { value: '2', label: 'Female' },
                                        ]}
                                      />
                                    </field.Label>
                                  )
                                }}
                              </form.AppField>
                            </TableCell>

                            <TableCell>
                              <Button
                                type='button'
                                onClick={() => field.removeValue(index)}
                                className='cursor-pointer'
                                disabled={isSubmitting}
                              >
                                <X />
                              </Button>
                            </TableCell>
                          </TableRow>
                        )
                      })}
                    </TableBody>
                  </Table>
                </div>
                <Button
                  type='button'
                  onClick={() => field.pushValue({ name: '', gender: '' })}
                  className='mt-2 mr-0 ml-auto flex cursor-pointer'
                  disabled={isSubmitting}
                >
                  <Plus /> Add
                </Button>
              </field.Label>
            )
          }}
        </form.AppField>

        <form.AppForm>
          <form.Button>Submit</form.Button>
        </form.AppForm>
      </form>
    </Container>
  )
}

export default FormPage
