import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "../ui/dropdown-menu";
import { Button } from "../ui/button";
import { Check, ChevronDown } from "lucide-react";
import type { Option } from "@/types/option";

export function FilterDropdown<T extends string>({
  allLabel,
  value,
  options,
  onSelect,
}: {
  allLabel: string;
  value: T | null;
  options: Option<T>[];
  onSelect: (value: T | null) => void;
}) {
  const items = [{ value: null, label: allLabel }, ...options];
  const current = items.find((item) => item.value === value) ?? items[0];

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">
          {current.label}
          <ChevronDown />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="start" className="w-40">
        {items.map((item) => {
          const selected = item === current;

          return (
            <DropdownMenuItem
              key={item.value ?? "all"}
              disabled={selected}
              onClick={() => onSelect(item.value)}
            >
              {item.label}
              {selected && <Check className="ml-auto" />}
            </DropdownMenuItem>
          );
        })}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
