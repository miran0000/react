export function Eyebrow({ children, withLine = false }) {
  return (
    <p className="eyebrow">
      {withLine && <span aria-hidden="true" />}
      {children}
    </p>
  )
}
