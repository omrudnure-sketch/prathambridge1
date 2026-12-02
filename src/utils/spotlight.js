/**
 * Updates CSS custom properties (--spot-x, --spot-y) for zero-rerender cursor card sheens.
 */
export function handleCursorSpotlight(event) {
  if (event.pointerType === 'touch') return
  const rect = event.currentTarget.getBoundingClientRect()
  event.currentTarget.style.setProperty('--spot-x', `${event.clientX - rect.left}px`)
  event.currentTarget.style.setProperty('--spot-y', `${event.clientY - rect.top}px`)
}
