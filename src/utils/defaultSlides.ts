/**
 * Default demo markdown content that showcases all DeckCraft features.
 */
export const defaultSlides = `# DeckCraft

### Markdown-Powered Presentations

Create beautiful slides from plain Markdown.

---

## Features at a Glance

- **Markdown Parsing** -- Write slides in Markdown
- **Live Preview** -- See changes in real time
- **Multiple Themes** -- 5 built-in color schemes
- **Speaker Notes** -- Keep notes hidden from audience
- **Export** -- HTML and PDF support
- **Keyboard Shortcuts** -- Full keyboard navigation

---

## Text Formatting

You can use **bold**, *italic*, and ~~strikethrough~~ text.

Combine them: ***bold and italic*** works too.

> "The best way to predict the future is to invent it."
> -- Alan Kay

---

## Lists

### Unordered List

- First item
- Second item
  - Nested item A
  - Nested item B
- Third item

### Ordered List

1. Write your slides in Markdown
2. Pick a theme
3. Present with confidence

---

## Code Blocks

### JavaScript

\`\`\`javascript
function greet(name) {
  return \`Hello, \${name}!\`;
}

console.log(greet('DeckCraft'));
\`\`\`

### Python

\`\`\`python
def fibonacci(n):
    a, b = 0, 1
    for _ in range(n):
        yield a
        a, b = b, a + b

list(fibonacci(10))
\`\`\`

---

## Tables

| Feature       | Status     | Priority |
|---------------|------------|----------|
| Slide Parser  | Complete   | High     |
| Themes        | Complete   | High     |
| Speaker Mode  | Complete   | Medium   |
| PDF Export    | Complete   | Medium   |
| Animations    | Planned    | Low      |

---

## Images

![Mountain Landscape](https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=400&fit=crop)

*Photo by Unsplash*

---

## Slide Layouts

Use horizontal rules to separate content sections:

---

This creates visual breathing room between ideas.

---

## Keyboard Shortcuts

| Key | Action |
|-----|--------|
| \`F5\` | Start presentation |
| \`Escape\` | Exit presentation |
| \`Arrow Right\` / \`Space\` | Next slide |
| \`Arrow Left\` | Previous slide |
| \`G\` | Toggle slide grid |
| \`S\` | Toggle speaker mode |

---

## Getting Started

1. Edit Markdown on the **left panel**
2. Preview slides on the **right panel**
3. Choose a **theme** from the toolbar
4. Press **F5** to present

???

Remember to mention that DeckCraft is open source and contributions are welcome!

---

## Speaker Notes

Content below the \`???\` separator is hidden from the audience.

This slide has speaker notes. Press **S** to open speaker mode and see them.

???

These are my speaker notes. The audience cannot see this text during the presentation. Use it to remind yourself of key talking points, transitions, and timing cues.

---

## Themes

DeckCraft ships with 5 beautiful themes:

- **Default** -- Clean white with purple accents
- **Dark** -- Dark background with red accents
- **Ocean** -- Deep blue with cyan highlights
- **Forest** -- Green tones for a natural feel
- **Sunset** -- Warm purple and red palette

Try switching themes using the toolbar!

---

# Thank You

### Questions?

Visit the GitHub repository to contribute or report issues.

???

Thank the audience and open the floor for questions. Have the demo URL ready to share.
`;
