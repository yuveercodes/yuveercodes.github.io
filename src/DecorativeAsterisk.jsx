// A vector keeps decorative asterisks from becoming platform-specific emoji.
export default function DecorativeAsterisk({ className }) {
  return <svg className={`decorative-asterisk ${className || ''}`} width="1em" height="1em" viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="12" aria-hidden="true" focusable="false">
    <path d="M50 6v88M6 50h88M19 19l62 62M19 81l62-62" />
  </svg>
}
