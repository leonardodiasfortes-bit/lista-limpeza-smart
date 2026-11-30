export default function Logo({ size = 44, className = '' }) {
  return (
    <div
      className={`bg-emerald text-white rounded-2xl flex items-center justify-center font-extrabold shrink-0 ${className}`}
      style={{ width: size, height: size, fontSize: size * 0.38 }}
    >
      KL
    </div>
  )
}
