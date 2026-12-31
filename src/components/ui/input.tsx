import { forwardRef, type InputHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

export const Input = forwardRef<HTMLInputElement, InputHTMLAttributes<HTMLInputElement>>(
  function Input({ className, ...props }, ref) {
    return (
      <input
        ref={ref}
        className={cn(
          "h-12 w-full rounded-xl border border-[#172033]/10 bg-[#f8f7ff] px-4 font-sans text-base text-[#172033]",
          "placeholder:text-[#94a3b8] transition-[border-color,box-shadow] duration-150 ease-out",
          "hover:border-[#8b5cf6]/30 focus-visible:border-[#8b5cf6] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8b5cf6]/20",
          className,
        )}
        {...props}
      />
    );
  },
);
