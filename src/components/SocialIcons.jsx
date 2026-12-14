// Íconos pequeños de redes. Cambia los href por tus perfiles.
export default function SocialIcons({ className = '' }) {
  const props = { width: 14, height: 14, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true }
  return (
    <div className={`social-icons ${className}`}>
      <a href="https://facebook.com" aria-label="Facebook" target="_blank" rel="noreferrer">
        <svg {...props}><path d="M15 3h-2a4 4 0 0 0-4 4v3H6v4h3v7h4v-7h3l1-4h-4V7a1 1 0 0 1 1-1h2z" /></svg>
      </a>
      <a href="https://x.com" aria-label="X" target="_blank" rel="noreferrer">
        <svg {...props}><path d="M4 4l16 16M20 4L4 20" /></svg>
      </a>
      <a href="https://instagram.com" aria-label="Instagram" target="_blank" rel="noreferrer">
        <svg {...props}><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="0.6" /></svg>
      </a>
    </div>
  )
}
