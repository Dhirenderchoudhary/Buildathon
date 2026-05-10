import useBudgetStore from "@/store/useBudgetStore"
import DebtCard from "./DebtCard"
import { ArrowRightLeft } from "lucide-react"
import { ILLUSTRATIONS } from "@/lib/constants"

export default function WhoOwesWhoList() {
  const debts = useBudgetStore((s) => s.debts)
  const loading = useBudgetStore((s) => s.loading)
  
  return (
    <div className="space-y-4">
      <h2 className="font-extrabold flex gap-2 items-center justify-start text-foreground text-xl tracking-tight uppercase">
        <ArrowRightLeft className="w-6 h-6 text-primary" />
        Settlements
      </h2>

      {loading ? (
        <p className="text-muted-foreground animate-pulse">Calculating balances...</p>
      ) : debts.length === 0 ? (
        <div className="mx-auto w-full flex flex-col items-center justify-center py-6">
          <img
            src={ILLUSTRATIONS.EMPTY_SETTLEMENTS}
            alt="Empty state"
          />
          <p className="text-foreground text-2xl font-bold tracking-tight">
            All settled.
          </p>
        </div>
      ) : (
        debts?.map((debt, index) => (
          <DebtCard key={debt.expenseId + "index" + index} debt={debt} />
        ))
      )}
    </div>
  )
}
