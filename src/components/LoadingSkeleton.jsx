function LoadingSkeleton({ rows = 4 }) {
  return (
    <div className="space-y-8">
      {Array.from({ length: rows }).map((_, index) => (
        <div
          key={index}
          className="space-y-4 rounded-3xl border border-white/10 bg-white/5 p-6 shadow-soft"
        >
          <div className="h-6 w-1/4 rounded-full bg-white/10" />
          <div className="grid gap-4 sm:grid-cols-4">
            {Array.from({ length: 4 }).map((__, cardIndex) => (
              <div
                key={cardIndex}
                className="space-y-3 rounded-3xl bg-white/5 p-4"
              >
                <div className="h-48 w-full rounded-3xl bg-white/10" />
                <div className="h-4 w-3/4 rounded-full bg-white/10" />
                <div className="h-4 w-1/2 rounded-full bg-white/10" />
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

export default LoadingSkeleton;
