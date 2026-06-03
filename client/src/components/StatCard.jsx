function StatCard({ title, value, subtitle, currency = "₹" }) {
  return (
    <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm">
      <h3 className="text-sm font-medium text-slate-500">{title}</h3>

      <h2 className="mt-5 text-3xl font-semibold text-slate-950">
        {currency}{value}
      </h2>

      <p className="text-sm text-slate-500 mt-2">
        {subtitle}
      </p>
    </div>
  )
}

export default StatCard