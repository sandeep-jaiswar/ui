# Contributing

Thanks for helping build this library. The goal is a faithful, lightweight, accessible iOS 8-style design system with no runtime dependencies. Please keep that goal in mind when proposing changes.

## Ground rules

1. **No runtime dependencies.** `dependencies` in `package.json` must stay empty. React and React DOM are peer dependencies. Discuss in an issue before adding anything else.
2. **Tokens, not literals.** Colours, sizes, radii, fonts and durations come from `src/core/theme.ts`. Do not hard-code them in components or stylesheets. Add a token if you need a new value.
3. **Accessible by default.** Use native elements first. Add ARIA only when native semantics are not enough. Every interactive element must be keyboard operable and show a focus indicator.
4. **Themeable.** Every component must accept `className` and `style` and forward native props. Visual variants go through modifier classes, not inline styles.
5. **Small surface area.** Prefer composition over new props. If a feature needs a new prop, explain why in the pull request.

## Setup

```bash
git clone https://github.com/sandeep-jaiswar/ui.git
cd ui
npm install
npm test
```

Use Node.js 22.12 or newer (see `.nvmrc`).

## Adding a component

Each component lives in its own folder under `src/components/`:

```
src/components/Chip/
  Chip.tsx         component, typed props, forwardRef when it renders a DOM element
  chip.css         styles, using only --ios-* variables
  Chip.test.tsx    behaviour tests (roles, state, callbacks, keyboard)
```

Then:

1. Export the component and its prop types from `src/components/index.ts`.
2. Confirm the stylesheet is picked up: `npm run build` must list it in the output.
3. Add an entry to the component table in `README.md`.
4. Add a changeset: `npx changeset`.

Definition of done:

- [ ] Typed props with JSDoc on public props
- [ ] Native element and correct ARIA roles, with a test that queries by role
- [ ] Keyboard behaviour tested where relevant
- [ ] Respects `prefers-reduced-motion` if it animates
- [ ] `npm run typecheck`, `npm run lint`, `npm test`, `npm run build` all pass
- [ ] README updated, changeset added

## Commit and pull request conventions

- Use [Conventional Commits](https://www.conventionalcommits.org/): `feat:`, `fix:`, `docs:`, `refactor:`, `test:`, `chore:`.
- Keep pull requests focused. One component or one fix per pull request.
- Fill in the pull request template.

## Reporting bugs and requesting features

Use the issue templates. For security problems, follow [SECURITY.md](./SECURITY.md) instead of opening a public issue.

## Releasing

Releases are automated with [Changesets](https://github.com/changesets/changesets):

1. Add a changeset to user-facing pull requests (`npx changeset`).
2. When changes are merged to `main`, the Release workflow opens a "chore: release package" pull request.
3. Merging that pull request publishes to npm.

## Code of conduct

Participation is governed by the [Code of Conduct](./CODE_OF_CONDUCT.md).
