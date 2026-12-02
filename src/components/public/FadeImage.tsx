import { ImgHTMLAttributes, useEffect, useRef, useState } from 'react'

/**
 * An <img> that fades in over 200 ms once it has loaded (instantly with reduced motion).
 * If a photo fails, its gray frame stays, so the layout still holds.
 */
export function FadeImage({ className = '', onLoad, ...props }: ImgHTMLAttributes<HTMLImageElement>) {
  const ref = useRef<HTMLImageElement>(null)
  const [loaded, setLoaded] = useState(false)

  useEffect(() => {
    if (ref.current?.complete && ref.current.naturalWidth > 0) setLoaded(true)
  }, [])

  return (
    <img
      ref={ref}
      {...props}
      onLoad={(e) => {
        setLoaded(true)
        onLoad?.(e)
      }}
      className={`transition-opacity duration-200 ease-out ${loaded ? 'opacity-100' : 'opacity-0'} ${className}`}
    />
  )
}
