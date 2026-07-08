import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

/**
 * Combina clases de Tailwind evitando conflictos (usado por todos los
 * componentes de src/components/ui generados por shadcn).
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
