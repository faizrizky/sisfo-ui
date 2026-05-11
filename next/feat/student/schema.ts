import { yup } from '@/lib/utils'

export const updateStudentSchema = yup.object().shape({
  badge: yup.string().default<string>('Aktif').required('Badge is required'),
  fullName: yup.string().default<string>('').required('Fullname is required'),
  number: yup.number().default<number>(0).required('Number is required'),
  email: yup.string().default<string>('').required('Email is required'),
  password: yup.string().default<string>('').required('Password is required'),
  gender: yup.string().default<string>('').required('Gender is required'),
  music: yup.string().default<string>('').required('Music is required'),
  role: yup.string().default<string>('').required('Role is required'),
  address: yup.string().default<string>('').required('Address is required'),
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
    .nullable()
    .test('isRequired', 'Birthdate is required', (value) => !!value),
  profile: yup
    .array()
    .of(
      yup.object().shape({
        name: yup.string().required('Name is required').default<string>(''),
        role: yup.string().required('Role is required').default<string>(''),
        skills: yup
          .array()
          .of(yup.string().required())
          .min(1, 'Required min 1')
          .default([])
          .required('Hobby is required'),
      })
    )
    .min(1, 'Minimum 1')
    .required('Required')
    .default([]),
  files: yup
    .array()
    .of(
      yup.object({
        id: yup.string().default<string>(''),
        url: yup.string().default<string>(''),
        name: yup.string().default<string>(''),
      })
    )
    .default([{ id: '#', name: 'example-pdf', url: '/example-pdf.pdf' }]),
  media: yup
    .array()
    .of(
      yup.object({
        id: yup.string().default<string>(''),
        url: yup.string().default<string>(''),
        name: yup.string().default<string>(''),
      })
    )
    .default([
      // { id: '4', name: 'example-pdf', url: '/example-pdf.pdf' },
      // { id: '3', name: 'example-image', url: '/example-image.png' },
      // { id: '1', name: 'example-video', url: '/example-video.mov' },
      {
        id: '2',
        name: 'another-video',
        url: 'https://videos.pexels.com/video-files/12363703/12363703-uhd_2560_1440_24fps.mp4',
      },
    ]),
  stackId: yup.string().optional().default('1'),
  kindId: yup.string().optional().default(''),
  typeId: yup.string().optional().default(''),
})
