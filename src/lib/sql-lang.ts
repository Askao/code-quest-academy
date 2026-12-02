import { sql } from "@codemirror/lang-sql";
import { indentUnit } from "@codemirror/language";
import { keymap } from "@codemirror/view";
import { indentWithTab } from "@codemirror/commands";
import { editorSurfaceTheme } from "./editor-theme";

export const sqlEditorExtensions = [
  sql(),
  indentUnit.of("    "),
  keymap.of([indentWithTab]),
  editorSurfaceTheme,
];
