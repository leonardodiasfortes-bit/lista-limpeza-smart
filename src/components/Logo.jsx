import logoIcon from '../assets/logo-icon.png'

export default function Logo({ size = 44, className = '' }) {
  return (
    <img
      src={logoIcon}
      alt="Listou"
      className={`shrink-0 object-contain ${className}`}
      style={{ width: size, height: size }}
    />
  )
}
