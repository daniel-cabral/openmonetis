## Why

On 2026-12-09 a C6 statement review was applied with 9 "Só no banco" rows left on the default
"Pular". Nothing was written for them and the account ended R$ 1.203,01 above the bank. The sticky
bar already showed the difference, but nothing stopped the click. "Pular" stays the default (decision
in `harden-reconciliation-review`: a default of "Criar" lets one click create every unreviewed row,
which is how the CEMIG duplicate of the same day happened). The gap is that applying with skipped
rows and a non-matching balance is silent.

## What Changes

- Clicking "Aplicar" when at least one "Só no banco" row is in "Pular" **and** the projected value
  does not match the file target opens a confirmation dialog instead of applying.
- The dialog lists the skipped rows (first 5, then "e mais N") with date, description and signed
  amount, and states the resulting difference and its direction (acima/abaixo).
- Three actions: "Voltar e revisar" (closes, applies nothing), "Aplicar mesmo assim" (applies the
  current decisions), "Criar todas e aplicar" (switches every skipped bank-only row to "Criar", same
  as "Marcar todas como Criar", then applies).
- No dialog when the projection matches, when no bank-only row is skipped, or when the target is
  unavailable. Applies to statement and invoice reviews alike (same bar, same buckets).
- Default "Pular" is unchanged.

## Capabilities

### New Capabilities

(none)

### Modified Capabilities

- `statement-reconciliation`: adds a requirement for confirming Apply when bank-only rows are skipped
  and the projection does not match.

## Impact

- `src/features/transactions/components/reconciliation/reconciliation-review.tsx` (skipped rows,
  gate on Apply, create-all-then-apply)
- `src/features/transactions/components/reconciliation/reconciliation-apply-bar.tsx` (difference
  value reused by the dialog)
- New dialog component in the same folder, built on `src/shared/components/ui/alert-dialog.tsx`
- No server, schema or API change.
