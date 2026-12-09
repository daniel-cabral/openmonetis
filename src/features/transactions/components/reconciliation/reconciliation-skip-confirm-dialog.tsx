"use client";

import {
	AlertDialog,
	AlertDialogAction,
	AlertDialogCancel,
	AlertDialogContent,
	AlertDialogDescription,
	AlertDialogFooter,
	AlertDialogHeader,
	AlertDialogTitle,
} from "@/shared/components/ui/alert-dialog";
import { formatCurrency } from "@/shared/utils/currency";

const MAX_LISTED = 5;

export type SkippedRow = {
	key: string;
	date: string;
	description: string;
	/** Valor com sinal: despesa negativa, receita positiva. */
	amount: number;
};

interface ReconciliationSkipConfirmDialogProps {
	open: boolean;
	onOpenChange: (open: boolean) => void;
	skippedRows: SkippedRow[];
	/** Alvo menos previsto, em centavos: positivo = app abaixo, negativo = acima. */
	differenceCents: number;
	sourceLabel: "extrato" | "fatura";
	onApplyAnyway: () => void;
	onCreateAllAndApply: () => void;
}

const signedCurrency = (amount: number) =>
	`${amount > 0 ? "+" : ""}${formatCurrency(amount)}`;

export function ReconciliationSkipConfirmDialog({
	open,
	onOpenChange,
	skippedRows,
	differenceCents,
	sourceLabel,
	onApplyAnyway,
	onCreateAllAndApply,
}: ReconciliationSkipConfirmDialogProps) {
	const count = skippedRows.length;
	const article = sourceLabel === "fatura" ? "da" : "do";
	const hidden = count - MAX_LISTED;

	return (
		<AlertDialog open={open} onOpenChange={onOpenChange}>
			<AlertDialogContent>
				<AlertDialogHeader>
					<AlertDialogTitle>
						{count === 1
							? `1 linha ${article} ${sourceLabel} não será criada`
							: `${count} linhas ${article} ${sourceLabel} não serão criadas`}
					</AlertDialogTitle>
					<AlertDialogDescription>
						{count === 1 ? "Ela está" : "Elas estão"} em Pular. Depois de
						aplicar, o {sourceLabel === "fatura" ? "total" : "saldo"} do app vai
						ficar{" "}
						<b className="text-foreground">
							{formatCurrency(Math.abs(differenceCents) / 100)}{" "}
							{differenceCents < 0 ? "acima" : "abaixo"}
						</b>{" "}
						{article} {sourceLabel}.
					</AlertDialogDescription>
				</AlertDialogHeader>
				<ul className="flex flex-col gap-1 rounded-md border p-3 text-xs">
					{skippedRows.slice(0, MAX_LISTED).map((row) => (
						<li key={row.key} className="flex justify-between gap-2">
							<span>
								{row.date} {row.description}
							</span>
							<span className="shrink-0">{signedCurrency(row.amount)}</span>
						</li>
					))}
					{hidden > 0 && (
						<li className="text-muted-foreground">e mais {hidden}</li>
					)}
				</ul>
				<AlertDialogFooter>
					<AlertDialogCancel>Voltar e revisar</AlertDialogCancel>
					{/* Cancel so pelo visual outline; o clique aplica as decisoes atuais. */}
					<AlertDialogCancel onClick={onApplyAnyway}>
						Aplicar mesmo assim
					</AlertDialogCancel>
					<AlertDialogAction onClick={onCreateAllAndApply}>
						Criar todas e aplicar
					</AlertDialogAction>
				</AlertDialogFooter>
			</AlertDialogContent>
		</AlertDialog>
	);
}
