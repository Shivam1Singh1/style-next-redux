import { useState } from "react";
import { Check, ChevronsUpDown, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { CITIES, type City } from "@/lib/booking";
import { cn } from "@/lib/utils";

interface CityComboboxProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  /** City ids to hide — used to stop the same city being both ends of a trip. */
  exclude?: string[];
  id?: string;
  "aria-invalid"?: boolean;
  "aria-describedby"?: string;
}

/** Searchable picker restricted to cities we actually serve. */
export const CityCombobox = ({
  value,
  onChange,
  placeholder = "Select a city",
  exclude = [],
  id,
  "aria-invalid": ariaInvalid,
  "aria-describedby": ariaDescribedBy,
}: CityComboboxProps) => {
  const [open, setOpen] = useState(false);
  const selected = CITIES.find((c) => c.id === value);
  const options = CITIES.filter((c) => !exclude.includes(c.id));

  // Aliases are folded into the searchable value so "Allahabad" matches Prayagraj.
  const searchValue = (city: City) =>
    [city.name, city.state, ...(city.aliases ?? [])].join(" ");

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          id={id}
          type="button"
          variant="outline"
          role="combobox"
          aria-expanded={open}
          aria-invalid={ariaInvalid}
          aria-describedby={ariaDescribedBy}
          className={cn(
            "h-10 w-full justify-between px-3 font-normal",
            !selected && "text-muted-foreground",
          )}
        >
          <span className="flex min-w-0 items-center gap-2">
            <MapPin className="h-4 w-4 shrink-0 text-muted-foreground" aria-hidden="true" />
            <span className="truncate">{selected ? selected.name : placeholder}</span>
          </span>
          <ChevronsUpDown className="h-4 w-4 shrink-0 opacity-50" aria-hidden="true" />
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-[--radix-popover-trigger-width] min-w-[16rem] p-0" align="start">
        <Command>
          <CommandInput placeholder="Search a city…" />
          <CommandList>
            <CommandEmpty>
              <p className="px-4 py-3 text-sm">
                We don&apos;t serve that city yet. We currently operate in{" "}
                {CITIES.map((c) => c.name).join(", ")}.
              </p>
            </CommandEmpty>
            <CommandGroup heading="Operational cities">
              {options.map((city) => (
                <CommandItem
                  key={city.id}
                  value={searchValue(city)}
                  onSelect={() => {
                    onChange(city.id);
                    setOpen(false);
                  }}
                >
                  <Check
                    className={cn(
                      "mr-2 h-4 w-4",
                      value === city.id ? "opacity-100" : "opacity-0",
                    )}
                    aria-hidden="true"
                  />
                  <span className="flex-1">{city.name}</span>
                  <span className="text-xs text-muted-foreground">{city.state}</span>
                </CommandItem>
              ))}
            </CommandGroup>
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  );
};
