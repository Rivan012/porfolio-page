# DESIGN.md

## Design Read

Reading this as: Personal portfolio page (`porfolio-page`) for prospective clients and hiring collaborators, in a warm editorial broadsheet style, dial `ENERGY 2 / RHYTHM 3 / MOTION 2`.

## Dial & Lever Summary

- **ENERGY 2 (Balanced)**: Confident editorial typography paired with warm cotton-paper surfaces, deep carbon ink, hairline section dividers, and one terracotta accent used strictly at key action moments.
- **RHYTHM 3 (Varied)**: Sections deliberately alternate structure: asymmetric two-column hero split, full-width lead project plus numbered index ledger, sticky bio paired with career table, and correspondence block paired with a contact form.
- **MOTION 2 (Purposeful)**: Subtle transitions on focus, hover, filter change, and modal open/close; zero endless loops and complete deactivation under `prefers-reduced-motion: reduce`.

## Palette (R-01, R-25, R-29, R-34)

Core colors: warm paper neutral, deep carbon ink neutral, and one deliberate accent (`--accent`), plus semantic error and success ink.

### Light Mode (Default: Warm Paper)
- `--bg-page`: `#F7F4EE` (warm unbleached paper)
- `--bg-surface`: `#EFEAE0` (secondary editorial panel)
- `--bg-elevated`: `#FFFDF9` (modal, form inputs, active sheet)
- `--text-primary`: `#181613` (16.45:1 on page)
- `--text-secondary`: `#524C44` (7.73:1 on page)
- `--border-subtle`: `#D6CEC2` (hairline editorial rule)
- `--border-strong`: `#7A7165` (4.37:1 on page, >= 3:1 WCAG 1.4.11 non-text contrast)
- `--accent`: `#A83B1F` (burnt terracotta, 5.78:1 on page; `#FFFDF9` on `#A83B1F` is 6.24:1)
- `--accent-hover`: `#872D15` (`#FFFDF9` on `#872D15` is 8.55:1)

### Dark Mode (Toggleable: Editorial Ink)
- `--bg-page`: `#141210` (warm obsidian ink)
- `--bg-surface`: `#1E1B18` (recessed charcoal surface)
- `--bg-elevated`: `#26221E` (modal and elevated controls)
- `--text-primary`: `#F3EFE7` (16.29:1 on page)
- `--text-secondary`: `#B8AFA2` (8.62:1 on page)
- `--border-subtle`: `#363029` (subtle divider)
- `--border-strong`: `#8C8275` (4.95:1 on page)
- `--accent`: `#E87152` (warm terracotta bright, 6.15:1 on page; `#141210` on `#E87152` is 6.15:1)
- `--accent-hover`: `#F28B70` (`#141210` on `#F28B70` is 7.74:1)

## R-31 Written Decisions

- **Why this color**: Warm cotton paper (`#F7F4EE`) with terracotta ink (`#A83B1F`) establishes an editorial publication feel rather than a generic blue-purple tech default, while keeping contrast above WCAG AA in both themes.
- **Why this layout**: Asymmetric hero, horizontal lead case study followed by numbered index rows, two-column experience ledger, and split contact area keep every section distinct (`RHYTHM 3`) instead of repeating identical card grids.
- **Why this typography**: `Fraunces` adds editorial character to headings, `Plus Jakarta Sans` keeps Indonesian and English body copy legible at small sizes, and `IBM Plex Mono` is restricted to tabular numbers, years, and `[PLACEHOLDER]` markers.
- **Why this spacing**: Fluid `clamp()` section padding and generous `1px` hairline rules use whitespace to separate editorial chapters cleanly across phone, tablet, and desktop breakpoints.
- **Why use cards/rows**: Only the lead project uses a split visual frame to anchor attention (`One focal point`), while supporting entries use compact bordered rows so hierarchy remains clear.
- **Why use these visuals/icons**: Simple custom architectural SVG placeholders mark unpopulated photo and project slots honestly per R-23 without faking final photography, and small inline SVGs only support labeled actions (menu, close, copy, theme toggle).
