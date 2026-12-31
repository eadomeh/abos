import { cn } from "@/lib/utils";

type Props = {
  className?: string;
  title?: string;
  glow?: boolean;
};

/** Combined green leaf-A and gradient ribbon mark with an orbital spark. */
export function AbosMark({ className, title = "ABOS", glow = false }: Props) {
  return (
    <img
      src="/abos-mark.svg"
      alt={title}
      width={64}
      height={64}
      className={cn(
        "shrink-0",
        glow && "drop-shadow-[0_10px_18px_rgba(79,70,229,0.28)]",
        className,
      )}
    />
  );
}
