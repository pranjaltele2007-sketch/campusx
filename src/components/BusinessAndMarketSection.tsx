import { useState } from 'react';
import { SOLUTION_DATA, MARKET_AND_BUSINESS_DATA } from '../data/pptData';

type BusinessTab = 'market' | 'lean' | 'competitors' | 'gtm';

export default function BusinessAndMarketSection() {
  const [activeTab, setActiveTab] = useState<BusinessTab>('market');

  return (
    <section id="business" className="py-20 bg-white border-y border-[#E2E8F0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Solution Design, Core Tech & Prototype Validation (Slides 14-16, 21-22) */}
        <div className="pb-16 border-b border-[#E2E8F0]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-5">
              <p className="text-xs font-medium text-[#047857] tracking-wide mb-2">
                03. Solution Design &amp; Benefits
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#0F172A]">
                Campus-exclusive, verified peer-to-peer design
              </h2>
              <p className="mt-4 text-[#475569] leading-relaxed">
                {SOLUTION_DATA.uniqueness}
              </p>

              <div className="mt-6 pt-6 border-t border-[#E2E8F0] space-y-4">
                <div>
                  <div className="text-xs text-[#64748B]">Solution Format</div>
                  <div className="mt-1 text-sm font-semibold text-[#0F172A]">
                    {SOLUTION_DATA.solutionFormat}
                  </div>
                </div>

                <div>
                  <div className="text-xs text-[#64748B]">Core Technologies / Methodologies</div>
                  <div className="mt-2 grid grid-cols-2 sm:grid-cols-4 gap-3">
                    {SOLUTION_DATA.coreTechnologies.map((item) => (
                      <div
                        key={item.layer}
                        className="px-3 py-2 rounded-lg bg-[#F8FAFC] border border-[#E2E8F0]"
                      >
                        <div className="text-[11px] text-[#64748B]">{item.layer}</div>
                        <div className="text-sm font-semibold text-[#0F172A]">{item.tech}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-6">
              {/* Key Features & Prototype Validation */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="p-6 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0]">
                  <h3 className="text-base font-bold text-[#0F172A]">Key Features</h3>
                  <ul className="mt-3.5 space-y-2 text-sm text-[#334155]">
                    {SOLUTION_DATA.keyFeatures.map((feat, idx) => (
                      <li key={feat} className="flex gap-2.5">
                        <span className="font-mono text-xs text-[#047857] pt-0.5">0{idx + 1}</span>
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="p-6 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] flex flex-col justify-between">
                  <div>
                    <h3 className="text-base font-bold text-[#0F172A]">Prototype Validation</h3>
                    <div className="mt-3 flex items-baseline gap-6">
                      <div>
                        <span className="font-mono text-3xl font-bold text-[#0F172A] tabular-nums">
                          {SOLUTION_DATA.prototypeValidation.usersEngaged}
                        </span>
                        <span className="ml-1.5 text-xs text-[#64748B]">users engaged</span>
                      </div>
                      <div>
                        <span className="font-mono text-3xl font-bold text-[#047857] tabular-nums">
                          {SOLUTION_DATA.prototypeValidation.likedOrLoved}
                        </span>
                        <span className="ml-1.5 text-xs text-[#64748B]">liked or loved</span>
                      </div>
                    </div>
                  </div>

                  <div className="mt-4 pt-4 border-t border-[#E2E8F0] space-y-2.5 text-xs">
                    <div>
                      <span className="font-semibold text-[#047857]">Loved: </span>
                      <span className="text-[#475569]">
                        {SOLUTION_DATA.prototypeValidation.lovedFeedback}
                      </span>
                    </div>
                    <div>
                      <span className="font-semibold text-[#0F172A]">Feedback to improve: </span>
                      <span className="text-[#475569]">
                        {SOLUTION_DATA.prototypeValidation.dislikedFeedback}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* 4 Solution Benefits (Slide 16) */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2">
                {SOLUTION_DATA.benefits.map((benefit) => (
                  <div key={benefit.title} className="pt-4 border-t border-[#CBD5E1]">
                    <h4 className="text-sm font-bold text-[#0F172A]">{benefit.title}</h4>
                    <p className="mt-1.5 text-sm text-[#475569] leading-relaxed">
                      {benefit.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Business Strategy, Market Size, Lean Canvas, Competitors & GTM */}
        <div className="pt-16">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <p className="text-xs font-medium text-[#047857] tracking-wide mb-2">
                04. Business Model, Market &amp; Go-to-Market
              </p>
              <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#0F172A]">
                Market opportunity, Lean Canvas, and growth strategy
              </h3>
            </div>

            <div
              className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#F1F5F9] rounded-lg self-start"
              role="tablist"
              aria-label="Business analysis views"
            >
              {[
                { id: 'market' as const, label: 'Market & Macro' },
                { id: 'lean' as const, label: 'Lean Canvas' },
                { id: 'competitors' as const, label: 'Competitors' },
                { id: 'gtm' as const, label: 'GTM & Sales' },
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={activeTab === tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-3.5 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    activeTab === tab.id
                      ? 'bg-white text-[#0F172A] shadow-xs'
                      : 'text-[#475569] hover:text-[#0F172A]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {/* Tab 1: Market Size & Macro Analysis (Slides 19, 24, 25) */}
          {activeTab === 'market' && (
            <div className="mt-8 space-y-10">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
                {/* TAM / SAM / SOM Cards */}
                <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {[
                    MARKET_AND_BUSINESS_DATA.marketSize.tam,
                    MARKET_AND_BUSINESS_DATA.marketSize.sam,
                    MARKET_AND_BUSINESS_DATA.marketSize.som,
                  ].map((m, idx) => (
                    <div
                      key={m.label}
                      className={`p-6 rounded-xl border flex flex-col justify-between ${
                        idx === 2
                          ? 'bg-[#0D2622] text-white border-[#0D2622]'
                          : 'bg-[#F8FAFC] border-[#E2E8F0] text-[#0F172A]'
                      }`}
                    >
                      <div className={`text-xs font-medium ${idx === 2 ? 'text-[#6EE7B7]' : 'text-[#047857]'}`}>
                        {m.label}
                      </div>
                      <div className="my-4 font-mono text-2xl sm:text-3xl font-bold tabular-nums">
                        {m.value}
                      </div>
                      <div className={`text-xs ${idx === 2 ? 'text-[#CBD5E1]' : 'text-[#64748B]'}`}>
                        {m.detail}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Growth Rate, Assumptions & Source */}
                <div className="lg:col-span-5 p-6 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] flex flex-col justify-between">
                  <div>
                    <div className="text-xs font-semibold text-[#047857]">Market Growth Rate</div>
                    <div className="mt-1 font-mono text-2xl font-bold text-[#0F172A]">
                      {MARKET_AND_BUSINESS_DATA.marketSize.growthRate}
                    </div>
                    <p className="mt-4 text-sm text-[#475569] leading-relaxed">
                      <strong className="font-semibold text-[#0F172A]">Assumptions: </strong>
                      {MARKET_AND_BUSINESS_DATA.marketSize.assumptions}
                    </p>
                  </div>
                  <div className="mt-4 pt-4 border-t border-[#E2E8F0] text-xs text-[#64748B]">
                    Research Source: {MARKET_AND_BUSINESS_DATA.marketSize.source}
                  </div>
                </div>
              </div>

              {/* Macro Analysis (Slide 19) */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 pt-6 border-t border-[#E2E8F0]">
                <div className="p-6 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0]">
                  <h4 className="text-base font-bold text-[#047857]">Favourable Trends</h4>
                  <div className="mt-4 space-y-4">
                    {MARKET_AND_BUSINESS_DATA.macroAnalysis.favourable.map((t) => (
                      <div key={t.area} className="pb-3 border-b border-[#E2E8F0] last:border-0 last:pb-0">
                        <div className="text-xs font-semibold text-[#0F172A]">{t.area}</div>
                        <p className="mt-1 text-sm text-[#475569]">{t.description}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="p-6 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0]">
                  <h4 className="text-base font-bold text-[#0F172A]">Unfavourable Trends</h4>
                  <div className="mt-4 space-y-4">
                    {MARKET_AND_BUSINESS_DATA.macroAnalysis.unfavourable.map((t) => (
                      <div key={t.area} className="pb-3 border-b border-[#E2E8F0] last:border-0 last:pb-0">
                        <div className="text-xs font-semibold text-[#0F172A]">{t.area}</div>
                        <p className="mt-1 text-sm text-[#475569]">{t.description}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="text-xs text-[#64748B]">
                <span className="font-semibold text-[#334155]">Macro Data Sources: </span>
                {MARKET_AND_BUSINESS_DATA.macroAnalysis.sources.join(' · ')}
              </div>
            </div>
          )}

          {/* Tab 2: Lean Canvas (Slide 27) */}
          {activeTab === 'lean' && (
            <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {[
                { label: 'Problem', text: MARKET_AND_BUSINESS_DATA.leanCanvas.problem },
                { label: 'Solution', text: MARKET_AND_BUSINESS_DATA.leanCanvas.solution },
                { label: 'Unique Value Proposition', text: MARKET_AND_BUSINESS_DATA.leanCanvas.uvp },
                { label: 'Unfair Advantage', text: MARKET_AND_BUSINESS_DATA.leanCanvas.unfairAdvantage },
                { label: 'Customer Segment', text: MARKET_AND_BUSINESS_DATA.leanCanvas.customerSegments },
                { label: 'Key Metrics', text: MARKET_AND_BUSINESS_DATA.leanCanvas.keyMetrics },
                { label: 'Channels', text: MARKET_AND_BUSINESS_DATA.leanCanvas.channels },
                { label: 'Cost Structure', text: MARKET_AND_BUSINESS_DATA.leanCanvas.costStructure },
                { label: 'Revenue Streams', text: MARKET_AND_BUSINESS_DATA.leanCanvas.revenueStreams },
              ].map((block) => (
                <div
                  key={block.label}
                  className="p-5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0]"
                >
                  <div className="text-xs font-semibold text-[#047857]">{block.label}</div>
                  <p className="mt-2 text-sm text-[#334155] leading-relaxed">{block.text}</p>
                </div>
              ))}
            </div>
          )}

          {/* Tab 3: Competitors (Slides 17, 18, 23) */}
          {activeTab === 'competitors' && (
            <div className="mt-8 space-y-8">
              <div className="overflow-x-auto border border-[#E2E8F0] rounded-xl">
                <table className="w-full text-left text-sm">
                  <thead className="bg-[#F8FAFC] border-b border-[#E2E8F0] text-xs text-[#64748B]">
                    <tr>
                      <th className="py-3.5 px-5 font-semibold text-[#0F172A]">Competitor Name</th>
                      <th className="py-3.5 px-5 font-semibold text-[#0F172A]">Type</th>
                      <th className="py-3.5 px-5 font-semibold text-[#0F172A]">Strengths</th>
                      <th className="py-3.5 px-5 font-semibold text-[#0F172A]">Weaknesses</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E2E8F0]">
                    {MARKET_AND_BUSINESS_DATA.competitionAnalysis.map((row) => (
                      <tr key={row.name} className="bg-white">
                        <td className="py-3.5 px-5 font-semibold text-[#0F172A]">{row.name}</td>
                        <td className="py-3.5 px-5 text-[#475569]">{row.type}</td>
                        <td className="py-3.5 px-5 text-[#475569]">{row.strengths}</td>
                        <td className="py-3.5 px-5 text-[#047857] font-medium">{row.weaknesses}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="p-5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0]">
                  <div className="text-xs font-semibold text-[#047857]">Direct Competitors</div>
                  <p className="mt-2 text-sm text-[#334155]">
                    {MARKET_AND_BUSINESS_DATA.competitorsSummary.direct}
                  </p>
                </div>
                <div className="p-5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0]">
                  <div className="text-xs font-semibold text-[#047857]">
                    Direct Competitors Globally
                  </div>
                  <p className="mt-2 text-sm text-[#334155]">
                    {MARKET_AND_BUSINESS_DATA.competitorsSummary.directGlobally}
                  </p>
                </div>
                <div className="p-5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0]">
                  <div className="text-xs font-semibold text-[#047857]">
                    Indirect Competitors Globally
                  </div>
                  <p className="mt-2 text-sm text-[#334155]">
                    {MARKET_AND_BUSINESS_DATA.competitorsSummary.indirectGlobally}
                  </p>
                </div>
              </div>

              <div className="p-6 rounded-xl bg-[#0D2622] text-white">
                <div className="text-xs font-medium text-[#6EE7B7]">
                  Why CampusX is Better Than Competitors
                </div>
                <p className="mt-2 text-base text-[#E2E8F0] leading-relaxed">
                  {MARKET_AND_BUSINESS_DATA.whyBetter}
                </p>
              </div>
            </div>
          )}

          {/* Tab 4: GTM, Sales & Customer Service (Slides 24, 28, 29) */}
          {activeTab === 'gtm' && (
            <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                {
                  title: 'Geographic Focus',
                  body: MARKET_AND_BUSINESS_DATA.gtmAndSales.geographicFocus,
                },
                {
                  title: 'Digital Marketing Channels',
                  body: MARKET_AND_BUSINESS_DATA.gtmAndSales.digitalMarketing,
                },
                {
                  title: 'Physical Marketing Channels',
                  body: MARKET_AND_BUSINESS_DATA.gtmAndSales.physicalMarketing,
                },
                {
                  title: 'GTM Partners',
                  body: MARKET_AND_BUSINESS_DATA.gtmAndSales.gtmPartners,
                },
                {
                  title: 'Distribution & Digital Sales',
                  body: `${MARKET_AND_BUSINESS_DATA.gtmAndSales.distributionChannels} Sales via ${MARKET_AND_BUSINESS_DATA.gtmAndSales.digitalSalesChannels}`,
                },
                {
                  title: 'Physical Sales Channels',
                  body: MARKET_AND_BUSINESS_DATA.gtmAndSales.physicalSalesChannels,
                },
                {
                  title: 'Marketing KPIs',
                  body: MARKET_AND_BUSINESS_DATA.gtmAndSales.marketingKpis,
                },
                {
                  title: 'Sales KPIs',
                  body: MARKET_AND_BUSINESS_DATA.gtmAndSales.salesKpis,
                },
                {
                  title: 'Customer Service & Feedback',
                  body: `${MARKET_AND_BUSINESS_DATA.gtmAndSales.customerService} Feedback via ${MARKET_AND_BUSINESS_DATA.gtmAndSales.feedbackMethods}`,
                },
              ].map((card) => (
                <div
                  key={card.title}
                  className="p-5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0]"
                >
                  <div className="text-xs font-semibold text-[#047857]">{card.title}</div>
                  <p className="mt-2 text-sm text-[#334155] leading-relaxed">{card.body}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
