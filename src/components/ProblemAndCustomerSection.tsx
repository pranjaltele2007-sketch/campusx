import { useState } from 'react';
import { PROBLEM_DATA, CUSTOMER_DATA } from '../data/pptData';

type CustomerTab = 'persona' | 'jtbd' | 'validation';

export default function ProblemAndCustomerSection() {
  const [activeTab, setActiveTab] = useState<CustomerTab>('persona');

  return (
    <section id="problem" className="py-20 bg-[#F8FAFC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Problem Statement & Context */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pb-14 border-b border-[#E2E8F0]">
          <div className="lg:col-span-5">
            <p className="text-xs font-medium text-[#047857] tracking-wide mb-2">
              01. Problem Statement &amp; Industry
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#0F172A]">
              Why students struggle with books and college essentials
            </h2>
            <p className="mt-4 text-[#475569] leading-relaxed">{PROBLEM_DATA.problemBeingSolved}</p>

            <div className="mt-6 pt-6 border-t border-[#E2E8F0] grid grid-cols-3 gap-4">
              {PROBLEM_DATA.classification.map((item) => (
                <div key={item.label}>
                  <div className="text-xs text-[#64748B]">{item.label}</div>
                  <div className="mt-1 text-sm font-semibold text-[#0F172A]">{item.value}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="bg-white border border-[#E2E8F0] rounded-xl p-6 flex flex-col justify-between">
              <div>
                <div className="text-xs font-semibold text-[#047857]">Context</div>
                <p className="mt-2 text-lg font-semibold text-[#0F172A] leading-snug">
                  {PROBLEM_DATA.context}
                </p>
              </div>
              <p className="mt-4 pt-4 border-t border-[#F1F5F9] text-xs text-[#64748B]">
                Source: {PROBLEM_DATA.supportingSource}
              </p>
            </div>

            <div className="bg-white border border-[#E2E8F0] rounded-xl p-6 flex flex-col justify-between">
              <div>
                <div className="text-xs font-semibold text-[#047857]">Problem &amp; Impact</div>
                <p className="mt-2 text-sm text-[#0F172A] font-medium leading-relaxed">
                  {PROBLEM_DATA.problem}
                </p>
              </div>
              <p className="mt-4 pt-4 border-t border-[#F1F5F9] text-sm text-[#475569] leading-relaxed">
                {PROBLEM_DATA.impact}
              </p>
            </div>
          </div>
        </div>

        {/* 4-Column Problem Analysis (Slide 7) */}
        <div className="py-12 border-b border-[#E2E8F0]">
          <h3 className="text-xl font-bold text-[#0F172A]">Problem Analysis</h3>
          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {PROBLEM_DATA.analysis.map((item, idx) => (
              <div key={item.title} className="pt-4 border-t border-[#CBD5E1]">
                <span className="font-mono text-xs text-[#047857]">0{idx + 1}</span>
                <h4 className="mt-1.5 text-base font-semibold text-[#0F172A]">{item.title}</h4>
                <p className="mt-2 text-sm text-[#475569] leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Target Customers, Persona, JTBD & GOOTB Validation (Slides 8-13) */}
        <div className="pt-14">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <p className="text-xs font-medium text-[#047857] tracking-wide mb-2">
                02. Target Customer Segments &amp; Validation
              </p>
              <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#0F172A]">
                Who we serve and what students told us
              </h3>
            </div>

            <div
              className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#E2E8F0]/70 rounded-lg self-start"
              role="tablist"
              aria-label="Customer discovery sections"
            >
              {[
                { id: 'persona' as const, label: 'Segments & Persona' },
                { id: 'jtbd' as const, label: 'Jobs-to-be-Done' },
                { id: 'validation' as const, label: 'Alternatives & GOOTB' },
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

          {/* Tab 1: Segments & Persona Sanket */}
          {activeTab === 'persona' && (
            <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
              <div className="lg:col-span-5 space-y-6">
                <div className="bg-white border border-[#E2E8F0] rounded-xl p-6">
                  <div className="text-xs font-semibold text-[#047857]">Primary Segment</div>
                  <p className="mt-2 text-lg font-semibold text-[#0F172A] leading-snug">
                    {CUSTOMER_DATA.primarySegment}
                  </p>
                  <div className="mt-5 pt-5 border-t border-[#E2E8F0]">
                    <div className="text-xs font-semibold text-[#64748B]">Secondary Segment</div>
                    <p className="mt-1 text-sm font-medium text-[#334155]">
                      {CUSTOMER_DATA.secondarySegment}
                    </p>
                  </div>
                </div>

                <div className="bg-[#0D2622] text-white rounded-xl p-6">
                  <div className="text-xs text-[#6EE7B7] font-medium">Customer Persona</div>
                  <div className="mt-2 text-3xl font-bold">{CUSTOMER_DATA.persona.name}</div>
                  <div className="mt-2 flex items-center gap-2 text-sm text-[#CBD5E1]">
                    <span>Age: {CUSTOMER_DATA.persona.age}</span>
                    <span aria-hidden="true">·</span>
                    <span>Location: {CUSTOMER_DATA.persona.location}</span>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-7 bg-white border border-[#E2E8F0] rounded-xl p-6 sm:p-8">
                <h4 className="text-lg font-bold text-[#0F172A] pb-4 border-b border-[#E2E8F0]">
                  Customer Profile — {CUSTOMER_DATA.persona.name}
                </h4>
                <dl className="mt-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-5">
                  {CUSTOMER_DATA.persona.profile.map((field) => (
                    <div key={field.label}>
                      <dt className="text-xs text-[#64748B]">{field.label}</dt>
                      <dd className="mt-1 text-sm font-semibold text-[#0F172A]">{field.value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          )}

          {/* Tab 2: Jobs-to-be-Done (Slide 11) */}
          {activeTab === 'jtbd' && (
            <div className="mt-8 grid grid-cols-1 lg:grid-cols-3 gap-6">
              {CUSTOMER_DATA.jtbd.map((group) => (
                <div
                  key={group.type}
                  className="bg-white border border-[#E2E8F0] rounded-xl p-6 flex flex-col"
                >
                  <h4 className="text-lg font-bold text-[#0F172A] pb-3 border-b border-[#E2E8F0]">
                    {group.type}
                  </h4>
                  <ul className="mt-4 space-y-3 text-sm text-[#475569] leading-relaxed">
                    {group.points.map((pt, i) => (
                      <li key={i} className="flex gap-2.5">
                        <span className="font-mono text-xs text-[#047857] pt-0.5 shrink-0">
                          0{i + 1}
                        </span>
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          )}

          {/* Tab 3: Current Alternatives & GOOTB Validation (Slides 12 & 13) */}
          {activeTab === 'validation' && (
            <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
              <div className="lg:col-span-6 bg-white border border-[#E2E8F0] rounded-xl p-6 sm:p-8">
                <h4 className="text-lg font-bold text-[#0F172A]">Current Alternatives</h4>
                <ul className="mt-4 space-y-2.5 text-sm text-[#475569]">
                  {CUSTOMER_DATA.currentAlternatives.map((alt, i) => (
                    <li key={i} className="flex gap-2.5">
                      <span className="font-mono text-xs text-[#047857] pt-0.5 shrink-0">
                        0{i + 1}
                      </span>
                      <span>{alt}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 pt-6 border-t border-[#E2E8F0]">
                  <div className="text-xs font-semibold text-[#047857]">
                    Gaps in Current Alternatives
                  </div>
                  <p className="mt-2 text-sm text-[#0F172A] leading-relaxed">
                    {CUSTOMER_DATA.gapsInAlternatives}
                  </p>
                </div>
              </div>

              <div className="lg:col-span-6 bg-white border border-[#E2E8F0] rounded-xl p-6 sm:p-8 flex flex-col justify-between">
                <div>
                  <h4 className="text-lg font-bold text-[#0F172A]">Problem Validation (GOOTB)</h4>
                  <div className="mt-5 grid grid-cols-3 gap-4 pb-6 border-b border-[#E2E8F0]">
                    <div>
                      <div className="font-mono text-3xl font-bold text-[#0F172A] tabular-nums">
                        {CUSTOMER_DATA.gootbValidation.totalInterviewed}
                      </div>
                      <div className="mt-1 text-xs text-[#64748B]">
                        Total interviewed ({CUSTOMER_DATA.gootbValidation.inPerson} in-person,{' '}
                        {CUSTOMER_DATA.gootbValidation.virtually} virtual)
                      </div>
                    </div>
                    <div>
                      <div className="font-mono text-3xl font-bold text-[#047857] tabular-nums">
                        {CUSTOMER_DATA.gootbValidation.problemImportantCount}
                      </div>
                      <div className="mt-1 text-xs text-[#64748B]">
                        Problem is important to solve
                      </div>
                    </div>
                    <div>
                      <div className="font-mono text-3xl font-bold text-[#0F172A] tabular-nums">
                        {CUSTOMER_DATA.gootbValidation.dissatisfiedCount}
                      </div>
                      <div className="mt-1 text-xs text-[#64748B]">
                        Dissatisfied with current alternatives
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-6">
                  <div className="text-xs font-semibold text-[#64748B]">
                    Partial List of Potential Customers / Users Interviewed
                  </div>
                  <div className="mt-3 divide-y divide-[#F1F5F9]">
                    {CUSTOMER_DATA.gootbValidation.interviewees.map((person) => (
                      <div
                        key={person.name}
                        className="py-2.5 flex items-center justify-between text-sm"
                      >
                        <span className="font-semibold text-[#0F172A]">{person.name}</span>
                        <span className="text-[#64748B]">{person.occupation}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
