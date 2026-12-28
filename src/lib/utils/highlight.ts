import type { Highlighter } from 'mdsvex'
import { createHighlighterCoreSync } from 'shiki/core'
import { createJavaScriptRegexEngine } from 'shiki/engine/javascript'
import bash from 'shiki/langs/bash.mjs'
import htmlLang from 'shiki/langs/html.mjs'
import json from 'shiki/langs/json.mjs'
import svelte from 'shiki/langs/svelte.mjs'
import vitesseDark from 'shiki/themes/vitesse-dark.mjs'
import vitesseLight from 'shiki/themes/vitesse-light.mjs'

// Mdsvex 1 needs a synchronous highlighter, so load shiki eagerly.
const shiki = createHighlighterCoreSync({
  engine: createJavaScriptRegexEngine(),
  langs: [...svelte, ...bash, ...json, ...htmlLang],
  themes: [vitesseLight, vitesseDark]
})

// Mdsvex highlighter: emits a <pre> with dual-theme CSS vars so one build
// Serves both light and dark mode without re-rendering.
// Filename comes from the fence meta: ```ts src/lib/posts.ts
const FILENAME_RE = /(?:^|\s)file=(?<file>[^\s"]+|"[^"]+")|^\s*(?<bare>[^\s=]+\.[a-z]+)\s*$/i
const parseFilename = (metastring?: string): string | undefined => {
  if (!metastring) {
    return undefined
  }
  const match = metastring.match(FILENAME_RE)
  const raw = match?.groups?.file ?? match?.groups?.bare
  return raw ? raw.replace(/^"|"$/g, '') : undefined
}

const wrapWithFilename = (markup: string, filename: string | undefined, lines: number): string => {
  if (!filename) {
    return markup
  }
  // Inject a header bar between shiki's <pre> open tag and its content.
  const counter = `<span class="code-loc">${lines} ${lines === 1 ? 'line' : 'lines'}</span>`
  return markup.replace(
    /(?<open><pre[^>]*>)(?<code><code)/,
    `$<open><div class="code-filename not-typeset"><span>${filename}</span>${counter}</div>$<code>`
  )
}

export const highlighter: Highlighter = (code, { lang, meta, inline }) => {
  if (inline) {
    return undefined
  }
  const resolved = lang || 'text'
  const filename = parseFilename(meta)
  const lines = code.replace(/\n$/, '').split('\n').length

  const body = shiki.getLoadedLanguages().includes(resolved)
    ? shiki
        .codeToHtml(code, {
          lang: resolved,
          themes: { dark: 'vitesse-dark', light: 'vitesse-light' }
        })
        // Shiki marks the pre focusable, which svelte flags as an a11y error.
        .replace(' tabindex="0"', '')
    : `<pre class="shiki"><code>${code.replace(/&/g, '&amp;').replace(/</g, '&lt;')}</code></pre>`

  return wrapWithFilename(body, filename, lines)
}
