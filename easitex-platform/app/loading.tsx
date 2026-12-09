export default function Loading() {
  return (
    <div className="mx-auto max-w-[1320px] px-4 py-14 sm:px-6 lg:px-10">
      <div className="animate-pulse space-y-6">
        <div className="h-3 w-36 bg-rule/60" />
        <div className="h-10 w-2/3 bg-rule/60" />
        <div className="h-4 w-1/2 bg-rule/50" />
        <div className="grid grid-cols-1 gap-6 pt-6 md:grid-cols-3">
          <div className="h-48 border border-rule bg-paper" />
          <div className="h-48 border border-rule bg-paper" />
          <div className="h-48 border border-rule bg-paper" />
        </div>
      </div>
    </div>
  );
}
