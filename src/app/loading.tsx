export default function Loading() {
  return (
    <div className="fixed inset-x-0 top-0 z-[100] h-0.5 overflow-hidden bg-transparent">
      <div className="h-full w-1/2 animate-[shimmer_1s_ease-in-out_infinite] bg-gradient-to-r from-transparent via-accent to-transparent" />
    </div>
  );
}
