import { Loader } from 'lucide-react'

export function Loading() {
  return (
    <div className='absolute inset-0 z-10 flex items-center justify-center'>
      <div className='-mb-17 flex gap-2 text-sm opacity-60 md:mb-0'>
        <Loader className='animate-spin' size={20} />
        <p>Loading...</p>
      </div>
    </div>
  )
}
