export default function FrogMark({ size = 40, className = '' }) {
  return (
    <img
      src="/frog.png.png"
      alt="Frog mark"
      className={className}
      width={size}
      height={size}
      style={{ objectFit: 'contain', filter: 'grayscale(1) contrast(1.2)', mixBlendMode: 'multiply' }}
    />
  )
}
