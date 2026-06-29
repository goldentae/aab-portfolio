import useReveal from '../hooks/useReveal.js'
import './Reveal.css'

/**
 * Wraps a section so it gradually appears when scrolled into focus and
 * fades back out when it leaves. Renders as the tag you pass (default div).
 */
export default function Reveal({ as: Tag = 'div', children, ...rest }) {
  const [ref, active] = useReveal()
  return (
    <Tag ref={ref} className={`reveal ${active ? 'reveal--in' : ''}`} {...rest}>
      {children}
    </Tag>
  )
}
