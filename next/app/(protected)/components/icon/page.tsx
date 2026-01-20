import { Container, Icon, ICON_NAMES } from '@sisfo-remake/ui/src'

export default function OverviewPage() {
  return (
    <Container>
      <div className='grid grid-cols-6 gap-6'>
        {ICON_NAMES.map((iconName, key) => (
          <div key={key} className='space-y-2'>
            <Icon type={iconName} size={24} className='text-purple-500' />
            <small>{iconName}</small>
          </div>
        ))}
      </div>
    </Container>
  )
}
