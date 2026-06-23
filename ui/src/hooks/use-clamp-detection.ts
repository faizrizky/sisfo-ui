import { useState } from 'react'

const useClampDetection = () => {
  const [isExpanded, setIsExpanded] = useState(false)
  const [isClamped, setIsClamped] = useState(false)

  const ref = (el: HTMLDivElement | null) => {
    if (!el) return
    const check = () => setIsClamped(el.scrollHeight > el.clientHeight)
    check()
    const observer = new ResizeObserver(check)
    observer.observe(el)
    return () => observer.disconnect()
  }

  return { ref, isExpanded, setIsExpanded, isClamped }
}

export default useClampDetection
