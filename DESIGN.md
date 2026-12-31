# Design system

The look is "Emerald": a private bank style in forest greens on ivory. Professional, elegant, minimal and personal. Read this before changing anything visible.

Token values live in `src/index.css` and are the source of truth. This file says how to use them. If a change needs to break a rule here, ask first, then update this file in the same commit.

## Principles

- **Minimal at rest, detail on request.** Show a short line; let the visitor open the rest.
- **Personal.** Content should say what a résumé can't.
- **No greeting headlines** such as "Hello!" or "Hi, I'm".
- **Nothing that reads as performance data.** The chart in Recent Work is decoration.

## Color

Use token classes only. No hex, `oklch()` or Tailwind palette colors (`green-700`, `gray-500`) in components.

| Use | Classes |
|---|---|
| Page | `bg-background text-foreground` (set globally) |
| Tile surface | `bg-card` (from `Card`) |
| Secondary text | `text-muted-foreground` |
| Quiet fill (chips, placeholders) | `bg-secondary` |
| Emphasis, hover, focus | `primary`, `ring` |
| Dividers | `border`, `divide-y` |
| Intro tile only | `bg-hero`, `text-hero-foreground`, `text-hero-muted-foreground` |

Every color must work in light and dark. In light mode `primary` is `#112a12`; in dark mode it is a sage, because the dark green is unreadable there. The intro tile stays `#112a12` in both, so use the `hero-*` tokens inside it, never `primary`.

A new color means a new token, defined in both `:root` and `.dark` and mapped in `@theme inline`.

## Type

Two faces: **Cormorant Garamond** (`font-heading`) for display, **Inter** (`font-sans`) for everything else.

| Role | Classes |
|---|---|
| Name (one per page) | `h1`: `text-5xl font-semibold` |
| Feature title | `h3`: `text-2xl font-semibold` |
| Tile label | the `Label` component |
| Body | `text-sm`, inherited from `Card` |
| Intro line | `text-base` |
| Dates and figures | add `tabular-nums` |

**Watch out:** `index.css` gives every `h1`, `h2` and `h3` the serif. Components can add headings you don't see (`AccordionTrigger` renders inside an `h3`). Anything that should be Inter inside a heading needs `font-sans`.

Serif is for large text only. Don't use it below `text-2xl`.

## Layout and shape

- Page: `max-w-5xl`, one column on small screens, 12 columns from `md`, `gap-4`.
- Each section is one `Tile`. Don't build cards by hand or nest them.
- Column spans in a row add up to 12. Tiles in a row share a height.
- Inside tiles: rows use `py-2` with `divide-y border-y`; chips and buttons use `gap-2`.
- Corners come from the components, which derive from `--radius`. Don't add arbitrary radii.

## Motion

Subtle: fades, color changes and small shifts. No bouncing, parallax or scroll-triggered effects.

- Opening and closing: 500ms, `ease-[cubic-bezier(0.32,0.72,0,1)]`, height plus a fade (see `accordion.tsx`).
- Hover and filter changes: the default Tailwind transition.
- Every transition or animation you add needs `motion-reduce:transition-none` or `motion-reduce:animate-none`.
- Content must be readable without any animation having run.

## Components

- Use shadcn components from `src/components/ui`. Add missing ones with `npx shadcn add <name>`.
- Those files are ours to edit, and `accordion.tsx` has been. Never re-add an existing component with `--overwrite`.
- Expandable rows use `DetailRow` and `Detail` in `App.tsx`. Don't restyle an accordion by hand.
- Open questions uses `QuestionDeck`: one item at a time, swapped with a fade. Keep hidden faces in the same grid cell so the tile does not change height.
- Icons come from `lucide-react`.
- Filtering fades non-matching items to `opacity-25` with the `dim` helper. It doesn't hide or reorder them.
- Interactive elements must work by keyboard, show focus and, if icon-only, have an `aria-label`.

## Words

Plain, first person, short. Sentence case for labels and buttons. Date ranges use an en dash (`2023 – 2025`). All page text belongs in `src/content.ts`; tile labels and button text may stay in the components.

## Known exceptions

Existing one-offs. Don't copy them elsewhere.

- `text-[13px]` on `Label` and the skill chips.
- The intro tile's filter buttons override the `outline` variant with a long class list. If a second place needs that look, make it a `Button` variant.

## Before committing a visual change

1. `npm run lint` and `npm run build`.
2. Look at light mode, dark mode and a phone width.
3. Check keyboard focus on anything clickable.
