export default function AktVmLoading() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center gap-4 p-8 bg-slate-950">
      <div className="w-10 h-10 border-2 border-cyan-400 border-t-transparent rounded-full animate-spin" />
      <p className="text-slate-400 text-sm">Loading AKT VM...</p>
    </div>
  );
}
