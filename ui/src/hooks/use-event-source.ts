import { useEffect } from 'react'

interface useEventSourceProps<T> {
  onMessage: (data: T) => void
  eventUrl: string
  eventName?: string
}

export function useEventSource<T = []>({
  onMessage,
  eventUrl,
  eventName = '',
}: useEventSourceProps<T>) {
  useEffect(() => {
    const eventSource = new EventSource(eventUrl)
    const handler = (event: MessageEvent<T>) => {
      onMessage(typeof event.data === 'string' ? (JSON.parse(event.data) as never) : event.data)
    }

    eventSource.addEventListener(eventName, handler)

    return () => {
      eventSource.removeEventListener(eventName, handler)
      eventSource.close()
    }

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])
}
