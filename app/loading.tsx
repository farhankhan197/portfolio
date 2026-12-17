export default function Loading() {
  return (
    <div className="min-h-screen flex flex-col items-center p-6 bg-transparent">
      <div className="w-full max-w-3xl space-y-4 mt-20">
        {[1, 2, 3].map((i) => (
          <div key={i} className="loading-row" style={{ animationDelay: `${i * 100}ms` }}>
            <div className="h-20 bg-muted rounded-xl animate-pulse" />
          </div>
        ))}
      </div>
    </div>
  );
}
