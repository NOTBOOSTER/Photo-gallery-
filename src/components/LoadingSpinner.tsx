function LoadingSpinner() {
  return (
    <div className="flex flex-col items-center gap-6 py-10">
      <div className="flex flex-col items-center gap-2">
        <div className="w-8 h-8 border-2 border-neutral-600 border-t-violet-500 rounded-full animate-spin" />
        <p className="text-neutral-500 text-sm">Loading photos...</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 w-full">
        {Array.from({ length: 8 }).map((_, i) => (
          <div key={i} className="bg-neutral-800 border border-neutral-700 rounded-lg overflow-hidden animate-pulse">
            <div className="h-48 bg-neutral-700" />
            <div className="p-3 flex flex-col gap-2">
              <div className="h-3 bg-neutral-700 rounded w-3/4" />
              <div className="h-3 bg-neutral-700 rounded w-1/3" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default LoadingSpinner;
