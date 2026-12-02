import { forwardRef } from "react";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

interface PhoneInputProps {
  value: string;
  onChange: (value: string) => void;
  onBlur?: () => void;
  name?: string;
  id?: string;
  className?: string;
}

/**
 * Indian mobile number field with a fixed +91 prefix. Digits only, capped at 10,
 * so the value handed to validation is always clean.
 */
export const PhoneInput = forwardRef<HTMLInputElement, PhoneInputProps>(
  ({ value, onChange, onBlur, name, id, className }, ref) => (
    <div
      className={cn(
        "flex h-10 items-stretch overflow-hidden rounded-md border border-input focus-within:ring-2 focus-within:ring-ring focus-within:ring-offset-2",
        className,
      )}
    >
      <span className="flex items-center border-r border-input bg-muted px-3 text-sm text-muted-foreground">
        +91
      </span>
      <Input
        ref={ref}
        id={id}
        name={name}
        type="tel"
        inputMode="numeric"
        maxLength={10}
        placeholder="10-digit number"
        autoComplete="tel-national"
        value={value}
        onBlur={onBlur}
        onChange={(e) => onChange(e.target.value.replace(/\D/g, "").slice(0, 10))}
        className="h-full border-0 focus-visible:ring-0 focus-visible:ring-offset-0"
      />
    </div>
  ),
);

PhoneInput.displayName = "PhoneInput";
