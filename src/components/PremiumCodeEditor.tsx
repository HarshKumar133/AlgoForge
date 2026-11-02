"use client";

import { useMemo } from "react";
import CodeMirror from "@uiw/react-codemirror";
import type { Extension } from "@codemirror/state";
import { EditorView, keymap } from "@codemirror/view";
import { cpp } from "@codemirror/lang-cpp";
import { java } from "@codemirror/lang-java";
import { bracketMatching, syntaxHighlighting, HighlightStyle } from "@codemirror/language";
import { python } from "@codemirror/lang-python";
import { tags as t } from "@lezer/highlight";
import { indentWithTab } from "@codemirror/commands";

export type PremiumEditorLanguage = "Python" | "Java" | "C++";

type PremiumCodeEditorProps = {
  value: string;
  onChange: (value: string) => void;
  language: PremiumEditorLanguage;
  readOnly?: boolean;
  height?: number | string;
  onRunShortcut?: () => void;
  ariaLabel?: string;
};

function extensionForLanguage(language: PremiumEditorLanguage): Extension {
  if (language === "Java") {
    return java();
  }
  if (language === "C++") {
    return cpp();
  }
  return python();
}

const premiumTheme = EditorView.theme(
  {
    "&": {
      backgroundColor: "#000000",
      color: "#d9d9eaff"
    },
    ".cm-content": {
      caretColor: "#9de7ff",
      fontFamily: "ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace",
      fontSize: "12.5px",
      lineHeight: "1.6",
      padding: "14px 12px 16px 12px"
    },
    ".cm-scroller": {
      fontFamily: "inherit",
      backgroundColor: "#000000"
    },
    ".cm-gutters": {
      border: "none",
      backgroundColor: "#000000",
      color: "rgba(159, 177, 209, 0.75)"
    },
    ".cm-activeLine": {
      backgroundColor: "rgba(91, 192, 255, 0.07)"
    },
    ".cm-activeLineGutter": {
      backgroundColor: "rgba(91, 192, 255, 0.08)",
      color: "#d8f3ff"
    },
    ".cm-selectionBackground, ::selection": {
      backgroundColor: "rgba(91, 192, 255, 0.25) !important"
    },
    ".cm-cursor": {
      borderLeftColor: "#9de7ff"
    },
    ".cm-matchingBracket": {
      color: "#d8f3ff",
      outline: "1px solid rgba(157, 231, 255, 0.65)",
      borderRadius: "4px",
      backgroundColor: "rgba(157, 231, 255, 0.08)"
    }
  },
  { dark: true }
);

const premiumHighlight = HighlightStyle.define([
  { tag: [t.keyword, t.modifier], color: "#80c8ff" },
  { tag: [t.function(t.variableName), t.function(t.propertyName)], color: "#9de7ff" },
  { tag: [t.variableName], color: "#e9eefb" },
  { tag: [t.number, t.bool], color: "#f6b56a" },
  { tag: [t.string], color: "#9deac4" },
  { tag: [t.comment], color: "rgba(159, 177, 209, 0.72)", fontStyle: "italic" },
  { tag: [t.className, t.typeName], color: "#b6c8ff" }
]);

export function PremiumCodeEditor({
  value,
  onChange,
  language,
  readOnly = false,
  height = 360,
  onRunShortcut,
  ariaLabel
}: PremiumCodeEditorProps) {
  const computedHeight = typeof height === "number" ? `${height}px` : height;

  const extensions = useMemo(() => {
    const runShortcut = keymap.of([
      {
        key: "Mod-Enter",
        run: () => {
          if (!onRunShortcut) {
            return false;
          }
          onRunShortcut();
          return true;
        }
      },
      indentWithTab
    ]);

    return [
      extensionForLanguage(language),
      bracketMatching(),
      syntaxHighlighting(premiumHighlight),
      premiumTheme,
      runShortcut
    ] as Extension[];
  }, [language, onRunShortcut]);

  return (
    <div className="premium-code-editor">
      <CodeMirror
        aria-label={ariaLabel}
        value={value}
        editable={!readOnly}
        height={computedHeight}
        basicSetup={{
          lineNumbers: true,
          highlightActiveLine: true,
          highlightActiveLineGutter: true,
          foldGutter: false,
          dropCursor: false,
          allowMultipleSelections: true
        }}
        extensions={extensions}
        onChange={onChange}
      />
    </div>
  );
}
