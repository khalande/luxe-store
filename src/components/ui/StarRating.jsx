export default function StarRating({ rating = 0, size = 14, count, showCount = true, interactive = false, onRate }) {
  return (
    <div className="flex items-center gap-0.5">
      {[1,2,3,4,5].map(s => (
        <svg key={s} width={size} height={size} viewBox="0 0 24 24"
          onClick={() => interactive && onRate?.(s)}
          className={interactive ? "cursor-pointer transition-transform hover:scale-125" : ""}
          fill={s <= Math.round(rating) ? "#d4a80a" : "#d8d2c0"}
          stroke={s <= Math.round(rating) ? "#d4a80a" : "#d8d2c0"}
          strokeWidth="1">
          <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
        </svg>
      ))}
      {showCount && count !== undefined && <span className="text-xs text-ink-400 ml-1.5">({count})</span>}
    </div>
  )
}
