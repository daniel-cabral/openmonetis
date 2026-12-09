## 1. Gate logic

- [x] 1.1 Add `projectionDifferenceCents` and `shouldConfirmSkippedApply` to `src/features/transactions/lib/reconciliation-review.ts`, with cases in `reconciliation-review.test.ts` for: skipped + difference (true), skipped + zero (false), no skipped + difference (false), null target (false), sign of the difference; verify with `pnpm exec vitest run src/features/transactions/lib/reconciliation-review.test.ts`
- [ ] 1.2 Make `ReconciliationApplyBar` use `projectionDifferenceCents` for the Badge amount and `matches`; verify the bar still shows "Bate" / "Diferença de R$ X" in the review

## 2. Review wiring

- [ ] 2.1 Refactor the `decisions` IIFE into `buildDecisions(bankOnly)` and extract the create-all rule shared with `markAllBankOnlyAsCreate`; verify `pnpm exec tsc --noEmit` and the existing reconciliation tests pass unchanged
- [ ] 2.2 Create `reconciliation-skip-confirm-dialog.tsx` per design "UI decisions" (preview A); verify it renders the list, "e mais N" and the acima/abaixo text in the review
- [ ] 2.3 Gate Apply in `reconciliation-review.tsx`: open the dialog when `shouldConfirmSkippedApply`, otherwise apply; wire "Voltar e revisar", "Aplicar mesmo assim" and "Criar todas e aplicar" (`setBankOnlyState(next)` + `onApply(buildDecisions(next))`); verify each spec scenario manually in a local review with the C6 statement in `.examples/`

## 3. Release

- [ ] 3.1 Bump version in `package.json`, `CHANGELOG.md` (intro paragraph + Alterado) and README badge; run `pnpm exec tsc --noEmit`, `pnpm exec vitest run --maxWorkers=4` and `pnpm exec biome check --formatter-enabled=false .`, all green
