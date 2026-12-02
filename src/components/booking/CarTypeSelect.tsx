import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { CAR_TYPES } from "@/lib/booking";

interface CarTypeSelectProps {
  value: string;
  onChange: (value: string) => void;
  id?: string;
}

export const CarTypeSelect = ({ value, onChange, id }: CarTypeSelectProps) => (
  <Select value={value} onValueChange={onChange}>
    <SelectTrigger id={id} className="h-10">
      <SelectValue placeholder="Select a car type" />
    </SelectTrigger>
    <SelectContent>
      {CAR_TYPES.map((car) => (
        <SelectItem key={car.id} value={car.id}>
          <span className="font-medium">{car.name}</span>
          <span className="text-muted-foreground"> — {car.seatLabel}</span>
        </SelectItem>
      ))}
    </SelectContent>
  </Select>
);
