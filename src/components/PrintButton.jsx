'use client'

export default function PrintButton() {
  return (
    <button type="button" className="action" onClick={() => window.print()}>
      Print
    </button>
  )
}
