import { useState, useMemo } from 'react';
import { RotateCcw } from 'lucide-react';
import { FINANCIALS_DATA } from '../data/pptData';

export default function FinancialsSection() {
  const [startTx, setStartTx] = useState(FINANCIALS_DATA.startingTransactionsPerMonth);
  const [monthlyGrowth, setMonthlyGrowth] = useState(FINANCIALS_DATA.monthlySalesGrowthPercent);
  const [avgTxValue, setAvgTxValue] = useState(FINANCIALS_DATA.averageTransactionValue);
  const [commissionPct, setCommissionPct] = useState(FINANCIALS_DATA.commissionRatePercent);

  const isBaseline =
    startTx === FINANCIALS_DATA.startingTransactionsPerMonth &&
    monthlyGrowth === FINANCIALS_DATA.monthlySalesGrowthPercent &&
    avgTxValue === FINANCIALS_DATA.averageTransactionValue &&
    commissionPct === FINANCIALS_DATA.commissionRatePercent;

  const sim = useMemo(() => {
    const commissionPerTx = (avgTxValue * commissionPct) / 100;
    const variableCostPerTx = FINANCIALS_DATA.variableCostPerTransaction; // ₹5 per tx (Slide 33/34)
    const contributionPerTx = commissionPerTx - variableCostPerTx;
    const fixedMonthly = FINANCIALS_DATA.fixedOperatingCostPerMonth; // ₹6,000/mo

    let totalTx = 0;
    let breakEvenMonth: number | null = null;
    const monthlySeries: { month: number; tx: number; rev: number; profit: number }[] = [];

    for (let m = 1; m <= 12; m++) {
      const tx = startTx * Math.pow(1 + monthlyGrowth / 100, m - 1);
      totalTx += tx;
      const rev = tx * commissionPerTx;
      const contrib = tx * contributionPerTx;
      const monthlyNet = contrib - fixedMonthly;
      if (breakEvenMonth === null && contrib >= fixedMonthly) {
        breakEvenMonth = m;
      }
      monthlySeries.push({ month: m, tx, rev, profit: monthlyNet });
    }

    const annualRevenue = Math.round(totalTx * commissionPerTx);
    const annualVariable = Math.round(totalTx * variableCostPerTx);
    const grossProfit = annualRevenue - annualVariable;
    const annualFixed = fixedMonthly * 12;
    const totalExpenses = annualVariable + annualFixed;
    const netIncome = annualRevenue - totalExpenses;

    return {
      commissionPerTx,
      contributionPerTx,
      totalTx: Math.round(totalTx),
      annualRevenue,
      annualVariable,
      grossProfit,
      annualFixed,
      totalExpenses,
      netIncome,
      breakEvenMonth,
      monthlySeries,
    };
  }, [startTx, monthlyGrowth, avgTxValue, commissionPct]);

  const maxMonthlyRev = Math.max(...sim.monthlySeries.map((m) => m.rev), 1);

  return (
    <section id="financials" className="py-20 bg-[#F8FAFC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-medium text-[#047857] tracking-wide mb-2">
            05. Revenue Models, Unit Economics &amp; Financial Projections
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#0F172A]">
            How CampusX generates revenue and reaches break-even
          </h2>
          <p className="mt-3 text-[#475569] leading-relaxed">
            Currency: {FINANCIALS_DATA.currency} · Business Model:{' '}
            {FINANCIALS_DATA.chosenBusinessModel} · Primary:{' '}
            {FINANCIALS_DATA.primaryRevenueModel} · Secondary:{' '}
            {FINANCIALS_DATA.secondaryRevenueModel}.
          </p>
        </div>

        {/* Unit Economics per Successful Transaction (Slide 34) */}
        <div className="mt-10 bg-white border border-[#E2E8F0] rounded-xl p-6 sm:p-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-5 border-b border-[#E2E8F0]">
            <div>
              <h3 className="text-lg font-bold text-[#0F172A]">
                Unit Economics per Successful Transaction
              </h3>
              <p className="text-xs text-[#64748B] mt-0.5">
                Unit of Sale: {FINANCIALS_DATA.unitOfSale} ({FINANCIALS_DATA.commissionRatePercent}%
                commission)
              </p>
            </div>
            <div className="font-mono text-xs text-[#047857] font-medium">
              ₹{FINANCIALS_DATA.commissionPerAvgTransaction} commission − ₹
              {FINANCIALS_DATA.variableCostPerTransaction} variable cost = ₹
              {FINANCIALS_DATA.contributionPerAvgTransaction} contribution
            </div>
          </div>

          <div className="mt-6 grid grid-cols-2 lg:grid-cols-4 gap-6">
            <div>
              <div className="text-xs text-[#64748B]">Average Transaction Value</div>
              <div className="mt-1.5 font-mono text-3xl font-bold text-[#0F172A] tabular-nums">
                ₹{FINANCIALS_DATA.averageTransactionValue}
              </div>
              <div className="mt-1 text-xs text-[#64748B]">Amount paid by buyer</div>
            </div>
            <div>
              <div className="text-xs text-[#64748B]">CampusX Commission</div>
              <div className="mt-1.5 font-mono text-3xl font-bold text-[#047857] tabular-nums">
                5% = ₹{FINANCIALS_DATA.commissionPerAvgTransaction}
              </div>
              <div className="mt-1 text-xs text-[#64748B]">Revenue earned by platform</div>
            </div>
            <div>
              <div className="text-xs text-[#64748B]">Variable Cost</div>
              <div className="mt-1.5 font-mono text-3xl font-bold text-[#0F172A] tabular-nums">
                ₹{FINANCIALS_DATA.variableCostPerTransaction}
              </div>
              <div className="mt-1 text-xs text-[#64748B]">Estimated payment / support cost</div>
            </div>
            <div>
              <div className="text-xs text-[#64748B]">Contribution</div>
              <div className="mt-1.5 font-mono text-3xl font-bold text-[#047857] tabular-nums">
                ₹{FINANCIALS_DATA.contributionPerAvgTransaction}
              </div>
              <div className="mt-1 text-xs text-[#64748B]">Revenue minus variable cost</div>
            </div>
          </div>
        </div>

        {/* Year 1 P&L Summary & Interactive Commission Projection Simulator (Slides 30-34) */}
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Interactive Controls */}
          <div className="lg:col-span-5 bg-white border border-[#E2E8F0] rounded-xl p-6 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-2 pb-4 border-b border-[#E2E8F0]">
                <div>
                  <h3 className="text-base font-bold text-[#0F172A]">
                    Year 1 Revenue Assumptions
                  </h3>
                  <p className="text-xs text-[#64748B] mt-0.5">
                    {isBaseline ? 'Showing exact PPT baseline figures' : 'Custom scenario preview'}
                  </p>
                </div>
                {!isBaseline && (
                  <button
                    type="button"
                    onClick={() => {
                      setStartTx(FINANCIALS_DATA.startingTransactionsPerMonth);
                      setMonthlyGrowth(FINANCIALS_DATA.monthlySalesGrowthPercent);
                      setAvgTxValue(FINANCIALS_DATA.averageTransactionValue);
                      setCommissionPct(FINANCIALS_DATA.commissionRatePercent);
                    }}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium text-[#047857] hover:bg-[#047857]/5 rounded-md cursor-pointer whitespace-nowrap shrink-0"
                  >
                    <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Reset PPT</span>
                  </button>
                )}
              </div>

              <div className="mt-5 space-y-5">
                <div>
                  <div className="flex justify-between text-xs mb-1.5">
                    <label htmlFor="sim-tx" className="font-medium text-[#334155]">
                      Starting Transactions / Month
                    </label>
                    <span className="font-mono font-semibold text-[#0F172A] tabular-nums">
                      {startTx}
                    </span>
                  </div>
                  <input
                    id="sim-tx"
                    type="range"
                    min="50"
                    max="400"
                    step="10"
                    value={startTx}
                    onChange={(e) => setStartTx(Number(e.target.value))}
                    className="w-full accent-[#047857] cursor-pointer"
                  />
                </div>

                <div>
                  <div className="flex justify-between text-xs mb-1.5">
                    <label htmlFor="sim-growth" className="font-medium text-[#334155]">
                      Monthly Sales Growth
                    </label>
                    <span className="font-mono font-semibold text-[#0F172A] tabular-nums">
                      {monthlyGrowth}%
                    </span>
                  </div>
                  <input
                    id="sim-growth"
                    type="range"
                    min="0"
                    max="25"
                    step="1"
                    value={monthlyGrowth}
                    onChange={(e) => setMonthlyGrowth(Number(e.target.value))}
                    className="w-full accent-[#047857] cursor-pointer"
                  />
                </div>

                <div>
                  <div className="flex justify-between text-xs mb-1.5">
                    <label htmlFor="sim-avg" className="font-medium text-[#334155]">
                      Average Transaction Value
                    </label>
                    <span className="font-mono font-semibold text-[#0F172A] tabular-nums">
                      ₹{avgTxValue}
                    </span>
                  </div>
                  <input
                    id="sim-avg"
                    type="range"
                    min="150"
                    max="1000"
                    step="50"
                    value={avgTxValue}
                    onChange={(e) => setAvgTxValue(Number(e.target.value))}
                    className="w-full accent-[#047857] cursor-pointer"
                  />
                </div>

                <div>
                  <div className="flex justify-between text-xs mb-1.5">
                    <label htmlFor="sim-comm" className="font-medium text-[#334155]">
                      CampusX Commission Rate
                    </label>
                    <span className="font-mono font-semibold text-[#047857] tabular-nums">
                      {commissionPct}% (₹{sim.commissionPerTx.toFixed(0)}/tx)
                    </span>
                  </div>
                  <input
                    id="sim-comm"
                    type="range"
                    min="2"
                    max="10"
                    step="1"
                    value={commissionPct}
                    onChange={(e) => setCommissionPct(Number(e.target.value))}
                    className="w-full accent-[#047857] cursor-pointer"
                  />
                </div>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-[#E2E8F0] flex justify-between text-xs text-[#64748B]">
              <span>Fixed Operating Cost: ₹6,000 / month</span>
              <span>Variable Cost: ₹5 / tx</span>
            </div>
          </div>

          {/* Year 1 P&L Output & Monthly Revenue Bar Chart */}
          <div className="lg:col-span-7 bg-[#0D2622] text-white rounded-xl p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-white/15">
                <div>
                  <div className="text-xs text-[#6EE7B7] font-medium">
                    P&amp;L Summary — Year 1 Estimate (INR)
                  </div>
                  <h3 className="mt-1 text-xl font-bold text-white">
                    Performance &amp; Break-Even Analysis
                  </h3>
                </div>
                <div className="text-right">
                  <div className="text-xs text-[#94A3B8]">Break-Even Month</div>
                  <div className="font-mono text-2xl font-bold text-[#6EE7B7] tabular-nums">
                    {sim.breakEvenMonth ? `Month ${sim.breakEvenMonth}` : 'Beyond Year 1'}
                  </div>
                </div>
              </div>

              <div className="mt-5 divide-y divide-white/10 text-sm">
                <div className="py-2.5 flex justify-between">
                  <span className="text-[#CBD5E1]">Marketplace commission revenue</span>
                  <span className="font-mono font-semibold text-white tabular-nums">
                    ₹{sim.annualRevenue.toLocaleString('en-IN')}
                  </span>
                </div>
                <div className="py-2.5 flex justify-between">
                  <span className="text-[#CBD5E1]">Variable operating costs</span>
                  <span className="font-mono text-[#CBD5E1] tabular-nums">
                    ₹{sim.annualVariable.toLocaleString('en-IN')}
                  </span>
                </div>
                <div className="py-2.5 flex justify-between">
                  <span className="text-[#6EE7B7] font-medium">Gross Profits for Year 1</span>
                  <span className="font-mono font-semibold text-[#6EE7B7] tabular-nums">
                    ₹{sim.grossProfit.toLocaleString('en-IN')}
                  </span>
                </div>
                <div className="py-2.5 flex justify-between">
                  <span className="text-[#CBD5E1]">Fixed operating costs</span>
                  <span className="font-mono text-[#CBD5E1] tabular-nums">
                    ₹{sim.annualFixed.toLocaleString('en-IN')}
                  </span>
                </div>
                <div className="py-2.5 flex justify-between">
                  <span className="text-[#CBD5E1]">Total expenses</span>
                  <span className="font-mono text-white tabular-nums">
                    ₹{sim.totalExpenses.toLocaleString('en-IN')}
                  </span>
                </div>
                <div className="pt-3 flex justify-between text-base font-bold">
                  <span>Net income / (loss)</span>
                  <span
                    className={`font-mono tabular-nums ${
                      sim.netIncome >= 0 ? 'text-[#6EE7B7]' : 'text-[#FCA5A5]'
                    }`}
                  >
                    {sim.netIncome >= 0
                      ? `₹${sim.netIncome.toLocaleString('en-IN')}`
                      : `-₹${Math.abs(sim.netIncome).toLocaleString('en-IN')}`}
                  </span>
                </div>
              </div>
            </div>

            {/* 12-Month Commission Growth Bar Chart */}
            <div className="mt-8 pt-6 border-t border-white/15">
              <div className="flex items-center justify-between text-xs text-[#94A3B8] mb-3">
                <span>Monthly Commission Revenue Trajectory (M1–M12)</span>
                <span className="font-mono text-[#6EE7B7]">
                  Total est. transactions: {sim.totalTx.toLocaleString('en-IN')}
                </span>
              </div>
              <div className="grid grid-cols-12 gap-1.5 items-end h-24">
                {sim.monthlySeries.map((pt) => {
                  const pct = Math.max(10, Math.round((pt.rev / maxMonthlyRev) * 100));
                  const isBreakEven = sim.breakEvenMonth !== null && pt.month >= sim.breakEvenMonth;
                  return (
                    <div key={pt.month} className="flex flex-col items-center gap-1 h-full justify-end">
                      <div
                        title={`Month ${pt.month}: ₹${Math.round(pt.rev).toLocaleString('en-IN')} commission`}
                        style={{ height: `${pct}%` }}
                        className={`w-full rounded-t-sm transition-all duration-150 ${
                          isBreakEven ? 'bg-[#34D399]' : 'bg-white/30'
                        }`}
                      />
                      <span className="font-mono text-[10px] text-[#94A3B8]">M{pt.month}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Back-of-the-Envelope 3-Year Financial Projections (Slide 20) */}
        <div className="mt-10 bg-white border border-[#E2E8F0] rounded-xl overflow-hidden">
          <div className="px-6 py-5 border-b border-[#E2E8F0] flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <h3 className="text-lg font-bold text-[#0F172A]">
              Back-of-the-Envelope 3-Year Financial Projections
            </h3>
            <span className="text-xs text-[#64748B]">
              Currency: {FINANCIALS_DATA.currency} · Business Model: {FINANCIALS_DATA.chosenBusinessModel}
            </span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-[#F8FAFC] border-b border-[#E2E8F0] text-xs text-[#64748B]">
                <tr>
                  <th className="py-3.5 px-6 font-semibold text-[#0F172A]">Area</th>
                  {FINANCIALS_DATA.backOfEnvelope3Year.map((col) => (
                    <th
                      key={col.year}
                      className="py-3.5 px-6 font-semibold text-[#0F172A] text-right"
                    >
                      {col.year}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E2E8F0] font-mono tabular-nums">
                <tr>
                  <td className="py-3.5 px-6 font-sans font-medium text-[#334155]">Revenues</td>
                  {FINANCIALS_DATA.backOfEnvelope3Year.map((col) => (
                    <td key={col.year} className="py-3.5 px-6 text-right text-[#0F172A]">
                      ₹{col.revenues.toLocaleString('en-IN')}
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="py-3.5 px-6 font-sans font-medium text-[#334155]">
                    Total Expenses
                  </td>
                  {FINANCIALS_DATA.backOfEnvelope3Year.map((col) => (
                    <td key={col.year} className="py-3.5 px-6 text-right text-[#475569]">
                      ₹{col.expenses.toLocaleString('en-IN')}
                    </td>
                  ))}
                </tr>
                <tr className="bg-[#F8FAFC]">
                  <td className="py-3.5 px-6 font-sans font-bold text-[#0F172A]">Profit</td>
                  {FINANCIALS_DATA.backOfEnvelope3Year.map((col) => (
                    <td
                      key={col.year}
                      className="py-3.5 px-6 text-right font-bold text-[#047857]"
                    >
                      ₹{col.profit.toLocaleString('en-IN')}
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
