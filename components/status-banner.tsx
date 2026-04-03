import { LoaderCircle } from "lucide-react";

type StatusBannerProps = {
  status: string;
  isLoading: boolean;
  generatedAt: string | null;
};

export function StatusBanner({
  status,
  isLoading,
  generatedAt,
}: StatusBannerProps) {
  return (
    <div className="glass-panel flex flex-col gap-2 rounded-3xl px-4 py-3 text-sm text-white/60 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex items-center gap-2">
        {isLoading ? (
          <LoaderCircle className="h-4 w-4 animate-spin text-violet-300" />
        ) : (
          <span className="h-2 w-2 rounded-full bg-emerald-400" />
        )}
        <span>{status}</span>
      </div>
      <div className="text-white/40">
        {generatedAt ? `Last concept generated ${generatedAt}` : "No concept generated yet"}
      </div>
    </div>
  );
}
