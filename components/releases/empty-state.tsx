export function ReleaseEmptyState() {
  return (
    <div className="flex flex-col items-center justify-center py-20 px-4">
      {/* Illustration */}
      <div className="w-48 h-48 mb-6 flex items-center justify-center">
        <svg viewBox="0 0 200 200" className="w-full h-full" fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Sad face */}
          <circle cx="100" cy="100" r="60" fill="#22C55E" opacity="0.8" />
          <circle cx="85" cy="90" r="6" fill="white" />
          <circle cx="115" cy="90" r="6" fill="white" />
          <path d="M 85 110 Q 100 100 115 110" stroke="white" strokeWidth="4" fill="none" />

          {/* Calendar in background */}
          <rect x="30" y="50" width="50" height="50" fill="#1F2937" opacity="0.6" rx="4" />
          <rect x="120" y="60" width="50" height="50" fill="#1F2937" opacity="0.6" rx="4" />

          {/* Person */}
          <circle cx="140" cy="130" r="8" fill="#9CA3AF" />
          <rect x="135" y="140" width="10" height="15" fill="#9CA3AF" />
        </svg>
      </div>

      <h2 className="text-2xl font-bold text-primary mb-2">No Release Schedule</h2>
      <p className="text-muted-foreground text-center">Sorry, there is no anime release schedule on this date</p>
    </div>
  )
}
