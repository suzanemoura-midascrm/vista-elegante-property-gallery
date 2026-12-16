import { cn } from "@/lib/utils";

export function Brand({ className }: { className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-3", className)}>
      <svg
        aria-hidden="true"
        className="h-11 w-10 shrink-0 text-primary"
        viewBox="0 0 44 52"
        fill="none"
      >
        <path
          d="M5 47V17l17 16 17-16v30M5 47h9V33l8 7 8-7v14h9"
          stroke="currentColor"
          strokeWidth="3.2"
          strokeLinecap="square"
          strokeLinejoin="miter"
        />
        <path d="M12 5l5 5 5-8 5 8 5-5-3 11H15L12 5Z" fill="currentColor" />
      </svg>
      <span className="flex min-w-0 flex-col">
        <span className="whitespace-nowrap text-lg font-extrabold tracking-[0.08em] text-foreground">
          SITE MIDAS
        </span>
        <span className="whitespace-nowrap text-[9px] font-medium tracking-[0.015em] text-primary">
          mostruário de sites para imobiliárias
        </span>
      </span>
    </span>
  );
}
