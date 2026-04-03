import { cn } from "@/lib/utils";

type ResultCardProps = {
  label: string;
  value?: string;
  list?: string[];
  className?: string;
};

export function ResultCard({ label, value, list, className }: ResultCardProps) {
  return (
    <article
      className={cn(
        "glass-panel rounded-[1.75rem] p-5 transition duration-300 hover:-translate-y-1 hover:border-white/14 hover:bg-white/[0.08]",
        className
      )}
    >
      <p className="text-xs uppercase tracking-[0.2em] text-white/38">{label}</p>

      {list ? (
        <ul className="mt-4 space-y-3 text-base leading-7 text-white/82">
          {list.map((item) => (
            <li key={item} className="rounded-2xl border border-white/8 bg-white/[0.03] px-4 py-3">
              {item}
            </li>
          ))}
        </ul>
      ) : (
        <p className="mt-4 text-lg leading-8 text-white/84">{value}</p>
      )}
    </article>
  );
}
