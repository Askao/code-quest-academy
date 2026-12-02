import { Palette } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { THEMES, applyTheme, useTheme, type Theme } from "@/lib/theme";

/** Lets anyone pick one of the four themes. The choice is remembered in the
 * browser (see src/lib/theme.ts) and applied before first paint by the small
 * script in __root.tsx. */
export function ThemeToggle({ className = "" }: { className?: string }) {
  const theme = useTheme();

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button
          type="button"
          className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-2 text-sm text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground ${className}`}
          aria-label="Choose a theme"
        >
          <Palette className="h-4 w-4" aria-hidden="true" />
          <span className="hidden sm:inline">Theme</span>
        </button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-64">
        <DropdownMenuLabel>Choose a theme</DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuRadioGroup value={theme} onValueChange={(value) => applyTheme(value as Theme)}>
          {THEMES.map((t) => (
            <DropdownMenuRadioItem
              key={t.id}
              value={t.id}
              className="gap-3 py-2 focus:bg-secondary focus:text-foreground"
            >
              <span
                className="flex h-7 w-10 shrink-0 overflow-hidden rounded border border-border"
                aria-hidden="true"
              >
                <span className="flex-1" style={{ backgroundColor: t.swatch[0] }} />
                <span className="flex-1" style={{ backgroundColor: t.swatch[1] }} />
                <span className="flex-1" style={{ backgroundColor: t.swatch[2] }} />
              </span>
              <span className="flex flex-col leading-tight">
                <span className="font-medium">{t.label}</span>
                <span className="text-xs text-muted-foreground">{t.hint}</span>
              </span>
            </DropdownMenuRadioItem>
          ))}
        </DropdownMenuRadioGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
