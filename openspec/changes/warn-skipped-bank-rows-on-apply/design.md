## Context

See proposal.md for the why; behavior is in `specs/statement-reconciliation/spec.md`.

- `reconciliation-review.tsx` builds `decisions` in an IIFE over component state; bank-only rows read
  `bankOnlyState[fp] ?? { action: "skip", ... }` through `getBankOnly`.
- `ReconciliationApplyBar` calls `onApply` directly; no confirmation step exists.
- The projected-vs-target difference is computed inline inside the bar's Badge
  (`|round(target*100) - round(projected*100)| / 100`); there is no shared value.
- `markAllBankOnlyAsCreate` turns skipped bank-only rows into `create` via `setBankOnlyState`.
- `signedAmount(amount, type)` already gives the signed value of a file row.

## Goals / Non-Goals

**Goals:** gate Apply with a confirmation in the exact condition of the spec; "Criar todas e
aplicar" in one click; pure, unit-tested gate logic.

**Non-Goals:** changing the "Pular" default; warning about skipped ambiguous or matched rows;
blocking Apply; any server change.

## Decisions

1. **Pure helpers in `src/features/transactions/lib/reconciliation-review.ts`:**
   - `projectionDifferenceCents(projection)` → `target*100 - projected*100` rounded, or `null` when
     target is null. The bar's Badge and the dialog both use it (single source for the number and
     its sign: positive target > projected → app below; negative → app above).
   - `shouldConfirmSkippedApply({ skippedCount, differenceCents })` → `skippedCount > 0 &&
     differenceCents !== null && differenceCents !== 0`.
   Alternative considered: keep the inline formula and duplicate it in the dialog. Rejected: two
   formulas drift, and the gate needs the sign.

2. **"Criar todas e aplicar" without waiting for a re-render.** Turn the `decisions` IIFE into
   `buildDecisions(bankOnly: typeof bankOnlyState)` and make `getBankOnly` read from the map passed
   in. The handler computes `next` (same rule as `markAllBankOnlyAsCreate`, extracted so both use
   it), calls `setBankOnlyState(next)` and `onApply(buildDecisions(next))`. Alternative: set state
   plus a "pending apply" flag consumed by `useEffect`. Rejected: indirect, and a re-render between
   the click and the effect could apply stale decisions.

3. **Dialog component** `reconciliation-skip-confirm-dialog.tsx` in the reconciliation components
   folder, built on `AlertDialog*` primitives (not `ConfirmActionDialog`, whose `description` is a
   string and has only two buttons). Props: `open`, `onOpenChange`, `skippedRows` (date,
   description, signed amount), `differenceCents`, `targetLabel`, `onApplyAnyway`,
   `onCreateAllAndApply`. Layout follows preview A (`previews/apply-skip-warning.html`).

4. **Gate placement.** The review passes `onApply` to the bar as a handler that checks
   `shouldConfirmSkippedApply` and opens the dialog, otherwise applies as today. The bar stays
   presentational.

## UI decisions

- Chosen: **preview A**, `openspec/changes/warn-skipped-bank-rows-on-apply/previews/apply-skip-warning.html`
  (loads the app's compiled CSS).
- AlertDialog, title "N linhas do extrato não serão criadas" (fatura: "N linhas da fatura não
  serão criadas"); description with the difference in bold and "acima"/"abaixo".
- Bordered list: first 5 skipped rows, `DD/MM descrição` left, signed currency right, then
  "e mais N" in muted text.
- Footer, left to right: "Voltar e revisar" (outline), "Aplicar mesmo assim" (outline), "Criar
  todas e aplicar" (primary).
- Discarded: B (text-only modal) gives no hint of which rows are missing; C (two-click inline bar)
  is too easy to click through and has no create-all shortcut.

## Risks / Trade-offs

- [After "Criar todas", a created row may duplicate an app transaction the matcher missed (the CEMIG
  case)] → accepted: the user picked this action explicitly from a list that shows every row; the
  undo toast reverts the batch.
- [Refactor of `decisions` into a function touches the Apply path] → covered by the existing
  `reconciliation-review.test.ts` plus a new case for the gate; manual check of apply in the
  real review.
