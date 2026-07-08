export default function Loading() {
  return (
    <div className="animate-[fade-rise_0.4s_ease]">
      <div className="mb-6 flex flex-col gap-3">
        <div className="skeleton h-3 w-24" />
        <div className="skeleton h-8 w-72" />
        <div className="skeleton h-3 w-96 max-w-full" />
      </div>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="skeleton h-36 rounded-2xl" />
        ))}
      </div>
      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="skeleton h-96 rounded-2xl lg:col-span-2" />
        <div className="skeleton h-96 rounded-2xl" />
      </div>
    </div>
  );
}
