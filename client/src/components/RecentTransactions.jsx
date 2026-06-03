import { useFinance } from "../context/FinanceContext";

function RecentTransactions() {
  const {
    expenses,
    currency,
  } = useFinance();

  const recentExpenses =
    [...expenses].reverse().slice(0, 5);

  return (
    <div className="rounded-3xl bg-white border border-slate-200 p-6 shadow-sm">

      <div className="flex justify-between items-center mb-6">

        <h2 className="text-xl font-semibold text-slate-950">
          Recent Transactions
        </h2>

        <span className="text-sm text-slate-500">
          Last 5
        </span>

      </div>

      <div className="space-y-4">

        {recentExpenses.length > 0 ? (
          recentExpenses.map(
            (expense, index) => (
              <div
                key={index}
                className="flex justify-between items-center border-b border-slate-100 pb-3"
              >
                <div>
                  <p className="font-medium text-slate-950">
                    {expense.title}
                  </p>

                  <p className="text-sm text-slate-500">
                    {expense.category}
                  </p>
                </div>

                <p className="font-semibold text-red-600">
                  {currency}
                  {expense.amount}
                </p>
              </div>
            )
          )
        ) : (
          <p className="text-slate-500">
            No transactions yet.
          </p>
        )}

      </div>
    </div>
  );
}

export default RecentTransactions;