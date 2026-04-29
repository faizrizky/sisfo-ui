import { useRef, useEffect } from 'react'

export const useFirstRender = <T extends () => void>(callback?: T) => {
  const callbackRef = useRef(callback)
  useEffect(() => callbackRef.current?.(), [])
}
