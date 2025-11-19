import { Container } from '@sisfo-remake/ui/container'
import { Badge } from '@sisfo-remake/ui/badge'

const Wrapper = ({ children }: { children: React.ReactNode }) => {
  return <div className='flex flex-wrap items-center gap-2'>{children}</div>
}

function BadgePage() {
  return (
    <Container>
      <div className='flex flex-col gap-4'>
        <Wrapper>
          shadcn variant:
          <Badge variant='default'>default</Badge>
          <Badge variant='secondary'>secondary</Badge>
          <Badge variant='outline'>outline</Badge>
        </Wrapper>

        <Wrapper>
          <Badge variant='success-ghost'>success-ghost</Badge>
          <Badge variant='success-outline'>success-outline</Badge>
          <Badge variant='success-light' className='opacity-50'>
            success-light (opacity 50)
          </Badge>
          <Badge variant='success-light'>success-light</Badge>
          <Badge variant='success'>success</Badge>
        </Wrapper>

        <Wrapper>
          <Badge variant='info-ghost'>info-ghost</Badge>
          <Badge variant='info-outline'>info-outline</Badge>
        </Wrapper>

        <Wrapper>
          <Badge variant='warning-ghost'>warning-ghost</Badge>
          <Badge variant='warning-outline'>warning-outline</Badge>
          <Badge variant='warning-light'>warning-light</Badge>
          <Badge variant='warning'>warning</Badge>
        </Wrapper>

        <Wrapper>
          <Badge variant='destructive-outline'>destructive-outline</Badge>
          <Badge variant='destructive-light'>destructive-light</Badge>
          <Badge variant='destructive'>destructive</Badge>
        </Wrapper>

        <Wrapper>
          <Badge variant='attention-light'>attention-light</Badge>
          <Badge variant='attention'>attention</Badge>
        </Wrapper>
      </div>
    </Container>
  )
}

export default BadgePage
