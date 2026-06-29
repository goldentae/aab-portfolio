import './StageDivider.css'

export default function StageDivider({ label }) {
  return (
    <div className="stage-divider" aria-hidden="true">
      <div className="stage-divider__line" />
      <span className="stage-divider__label mono-label">{label}</span>
      <div className="stage-divider__line" />
    </div>
  )
}
