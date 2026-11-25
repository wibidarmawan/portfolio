import type { Platform } from "@/lib/resume";

// Example code written for the home page: the same "save article" toggle,
// in the language and UI toolkit he shipped each platform with.
export type Sample = {
  platform: Platform;
  toolkit: string;
  since: string;
  file: string;
  lang: "swift" | "kotlin" | "vue";
  code: string;
};

export const samples: Sample[] = [
  {
    platform: "iOS",
    toolkit: "SwiftUI",
    since: "2021",
    file: "SaveButton.swift",
    lang: "swift",
    code: `struct SaveButton: View {
    @Binding var isSaved: Bool

    var body: some View {
        Button(isSaved ? "Saved" : "Save article") {
            isSaved.toggle()
        }
        .buttonStyle(.borderedProminent)
    }
}`,
  },
  {
    platform: "Android",
    toolkit: "Kotlin",
    since: "2021",
    file: "SaveButton.kt",
    lang: "kotlin",
    code: `class SaveButton(context: Context) : MaterialButton(context) {
    var isSaved = false
        set(value) {
            field = value
            text = if (value) "Saved" else "Save article"
        }

    init { setOnClickListener { isSaved = !isSaved } }
}`,
  },
  {
    platform: "Web",
    toolkit: "Vue",
    since: "2024",
    file: "SaveButton.vue",
    lang: "vue",
    code: `<script setup lang="ts">
const isSaved = defineModel<boolean>()
</script>

<template>
  <button @click="isSaved = !isSaved">
    {{ isSaved ? "Saved" : "Save article" }}
  </button>
</template>`,
  },
];

const KEYWORDS: Record<Sample["lang"], string[]> = {
  swift: ["struct", "var", "some", "let", "func", "true", "false"],
  kotlin: ["class", "var", "val", "set", "field", "if", "else", "init", "false", "true"],
  vue: ["const", "setup", "lang", "true", "false"],
};

export type Token = { text: string; kind: "plain" | "keyword" | "string" | "type" | "attr" | "tag" };

// A small highlighter for the three samples above; not a general parser.
export function tokenize(line: string, lang: Sample["lang"]): Token[] {
  const pattern = /("[^"]*"|'[^']*'|@\w+|<\/?[a-z][\w-]*|\/?>|\b[A-Za-z_]\w*\b|\s+|.)/g;
  const tokens: Token[] = [];
  for (const [part] of line.matchAll(pattern)) {
    let kind: Token["kind"] = "plain";
    if (/^["']/.test(part)) kind = "string";
    else if (part.startsWith("@")) kind = "attr";
    else if (/^<\/?[a-z]|^\/?>$/.test(part)) kind = "tag";
    else if (KEYWORDS[lang].includes(part)) kind = "keyword";
    else if (/^[A-Z]\w*$/.test(part)) kind = "type";
    const last = tokens.at(-1);
    if (last && last.kind === kind && kind === "plain") last.text += part;
    else tokens.push({ text: part, kind });
  }
  return tokens;
}
