import { GraduationCap } from "lucide-react";

export default function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-primary-500 to-primary-700 shadow-[0_2px_8px_rgba(22,163,74,0.35)]">
        <GraduationCap className="h-5 w-5 text-white" strokeWidth={2.25} />
      </span>
      <span className="text-lg font-bold tracking-tight text-slate-900">
        Studiora
      </span>
    </span>
  );
}
