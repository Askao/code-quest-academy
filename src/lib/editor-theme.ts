import { Prec } from "@codemirror/state";
import { EditorView } from "@codemirror/view";
import { isDarkTheme, useTheme } from "./theme";

/** Paints the code editor with the page's own colours, so it sits on the card
 * like everything else in whichever theme is chosen. The syntax colours come
 * from CodeMirror's built-in light or dark scheme (see useEditorColorScheme). */
export const editorSurfaceTheme = Prec.highest(
  EditorView.theme({
    "&": { backgroundColor: "var(--card)", color: "var(--foreground)" },
    ".cm-gutters": {
      backgroundColor: "var(--card)",
      color: "var(--muted-foreground)",
      border: "none",
    },
    ".cm-activeLine, .cm-activeLineGutter": {
      backgroundColor: "color-mix(in oklab, var(--primary) 8%, transparent)",
    },
    ".cm-cursor, .cm-dropCursor": { borderLeftColor: "var(--foreground)" },
    "&.cm-focused .cm-selectionBackground, .cm-selectionBackground, .cm-content ::selection": {
      backgroundColor: "color-mix(in oklab, var(--primary) 28%, transparent)",
    },
  }),
);

/** The CodeMirror colour scheme that matches the current page theme. */
export function useEditorColorScheme(): "light" | "dark" {
  return isDarkTheme(useTheme()) ? "dark" : "light";
}
