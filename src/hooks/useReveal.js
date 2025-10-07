import { useEffect, useRef, useState } from 'react'
export default function useReveal(options={threshold:0.2}) {
  const ref = useRef(null), [shown, setShown] = useState(false)
  useEffect(() => {
    const el = ref.current; if (!el) return
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setShown(true); io.disconnect() }
    }, options)
    io.observe(el); return () => io.disconnect()
  }, [])
  return { ref, shown }
}
