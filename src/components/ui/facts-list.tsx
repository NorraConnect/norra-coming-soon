import type { ReactNode } from "react";

import {
  CalendarIcon,
  ClockIcon,
  EuroIcon,
  GridIcon,
  PersonIcon,
  PinIcon,
  RulerIcon,
} from "@/components/icons";
import { cn } from "@/lib/utils";

const ICONS = {
  place: PinIcon,
  when: CalendarIcon,
  duration: ClockIcon,
  price: EuroIcon,
  person: PersonIcon,
  distance: RulerIcon,
  service: GridIcon,
} as const;

/** One row of a facts list: an optional icon, the term and the value. */
export interface Fact {
  readonly term: string;
  readonly value: ReactNode;
  readonly icon?: keyof typeof ICONS;
  /** Large figure style for the price. */
  readonly emphasis?: boolean;
}

/**
 * The facts list that is the same everywhere (norra-design board 3): Plaats,
 * Wanneer, Hoe lang, Prijs. A definition list, so screen readers read term and
 * value together; rows separated by a thin line.
 */
export function FactsList({ facts, className }: { facts: readonly Fact[]; className?: string }) {
  return (
    <dl className={cn("grid grid-cols-[auto_1fr] gap-x-4", className)}>
      {facts.map((fact) => {
        const Icon = fact.icon ? ICONS[fact.icon] : null;
        return (
          <div
            key={fact.term}
            className="col-span-2 grid grid-cols-subgrid border-b border-border py-2.5"
          >
            <dt className="flex items-start gap-3 font-semibold">
              {Icon ? <Icon size={20} className="mt-0.5" /> : null}
              {fact.term}
            </dt>
            <dd className={cn(fact.emphasis ? "text-figure text-[1.333rem]" : "")}>{fact.value}</dd>
          </div>
        );
      })}
    </dl>
  );
}
