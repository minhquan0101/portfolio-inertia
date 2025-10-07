import React from 'react'
import useReveal from '../hooks/useReveal'

export default function Section({ id, className='', children }) {
  const { ref, shown } = useReveal()
  return (
    <section
      id={id}
      ref={ref}
      className={`scroll-mt-20 transition-all duration-700 ${
        shown ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
      } ${className}`}
    >
      {children}
    </section>
  )
}
