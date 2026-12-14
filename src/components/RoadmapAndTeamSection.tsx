import { ROADMAP_AND_TEAM_DATA, VENTURE_INFO } from '../data/pptData';

export default function RoadmapAndTeamSection() {
  return (
    <>
      <section id="roadmap" className="py-20 bg-white border-t border-[#E2E8F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Venture Viability Assessment (Slides 35 & 36) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pb-16 border-b border-[#E2E8F0]">
            <div className="lg:col-span-4 bg-[#0D2622] text-white rounded-xl p-8 flex flex-col justify-between">
              <div>
                <p className="text-xs font-medium text-[#6EE7B7]">
                  06. Venture Viability Assessment
                </p>
                <div className="mt-4 font-mono text-5xl sm:text-6xl font-bold tracking-tight tabular-nums">
                  {ROADMAP_AND_TEAM_DATA.viabilityIndex}
                </div>
                <div className="mt-2 text-sm text-[#CBD5E1]">Venture Viability Index</div>
              </div>
              <div className="mt-8 pt-6 border-t border-white/15 text-xs text-[#94A3B8]">
                {VENTURE_INFO.program} · {VENTURE_INFO.institution}
              </div>
            </div>

            <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="p-6 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0]">
                <h3 className="text-base font-bold text-[#047857]">Strengths</h3>
                <p className="mt-3 text-sm text-[#334155] leading-relaxed">
                  {ROADMAP_AND_TEAM_DATA.strengths}
                </p>
              </div>

              <div className="p-6 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0]">
                <h3 className="text-base font-bold text-[#0F172A]">Areas of Improvement</h3>
                <ul className="mt-3 space-y-3 text-sm text-[#475569]">
                  {ROADMAP_AND_TEAM_DATA.areasOfImprovement.map((item) => (
                    <li key={item.title}>
                      <span className="font-semibold text-[#0F172A]">{item.title}: </span>
                      <span>{item.detail}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* 12-Month Next Steps Roadmap (Slides 35 & 37) */}
          <div className="py-16 border-b border-[#E2E8F0]">
            <div className="max-w-2xl">
              <p className="text-xs font-medium text-[#047857] tracking-wide mb-2">
                07. Next Steps — 12-Month Execution Plan
              </p>
              <h2 className="text-3xl font-bold tracking-tight text-[#0F172A]">
                Milestones, resources, and funding requirements
              </h2>
            </div>

            <div className="mt-8 overflow-x-auto border border-[#E2E8F0] rounded-xl">
              <table className="w-full text-left text-sm">
                <thead className="bg-[#F8FAFC] border-b border-[#E2E8F0] text-xs text-[#64748B]">
                  <tr>
                    <th className="py-3.5 px-5 font-semibold text-[#0F172A]">Timeline</th>
                    <th className="py-3.5 px-5 font-semibold text-[#0F172A]">Goals</th>
                    <th className="py-3.5 px-5 font-semibold text-[#0F172A]">Team Needed</th>
                    <th className="py-3.5 px-5 font-semibold text-[#0F172A]">
                      Physical Resources Needed
                    </th>
                    <th className="py-3.5 px-5 font-semibold text-[#0F172A] text-right">
                      Funds Needed
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E2E8F0]">
                  {ROADMAP_AND_TEAM_DATA.nextSteps.map((step) => (
                    <tr key={step.timeline} className="bg-white">
                      <td className="py-4 px-5 font-mono text-xs font-semibold text-[#047857] whitespace-nowrap">
                        {step.timeline}
                      </td>
                      <td className="py-4 px-5 font-medium text-[#0F172A]">{step.goal}</td>
                      <td className="py-4 px-5 text-[#475569]">{step.teamNeeded}</td>
                      <td className="py-4 px-5 text-[#475569]">{step.physicalResources}</td>
                      <td className="py-4 px-5 font-mono font-semibold text-[#0F172A] text-right tabular-nums whitespace-nowrap">
                        {step.fundsNeeded}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Venture Team & Mentors (Slides 3 & 38) */}
          <div className="pt-16">
            <div className="max-w-2xl">
              <p className="text-xs font-medium text-[#047857] tracking-wide mb-2">
                08. Venture Team &amp; Mentorship
              </p>
              <h2 className="text-3xl font-bold tracking-tight text-[#0F172A]">
                Built by students at MITAOE, Pune
              </h2>
            </div>

            <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {ROADMAP_AND_TEAM_DATA.team.map((member) => (
                <div
                  key={member.name}
                  className="p-6 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 text-xs text-[#64748B]">
                      <span className="font-semibold text-[#047857]">{member.role}</span>
                      <span>
                        {member.college} · {member.major}
                      </span>
                    </div>
                    <h3 className="mt-2 text-2xl font-bold text-[#0F172A]">{member.name}</h3>
                  </div>

                  <dl className="mt-6 pt-4 border-t border-[#E2E8F0] space-y-2 text-sm">
                    <div className="flex justify-between gap-2">
                      <dt className="text-[#64748B]">Key Skills</dt>
                      <dd className="font-medium text-[#0F172A] text-right">{member.keySkills}</dd>
                    </div>
                    <div className="flex justify-between gap-2">
                      <dt className="text-[#64748B]">Keen on continuing</dt>
                      <dd className="font-medium text-[#047857]">{member.keenToContinue}</dd>
                    </div>
                  </dl>
                </div>
              ))}

              <div className="p-6 rounded-xl bg-[#0D2622] text-white flex flex-col justify-between">
                <div>
                  <div className="text-xs font-medium text-[#6EE7B7]">Current Mentor</div>
                  <h3 className="mt-2 text-2xl font-bold">{ROADMAP_AND_TEAM_DATA.currentMentor}</h3>
                </div>
                <div className="mt-6 pt-4 border-t border-white/15">
                  <div className="text-xs text-[#94A3B8]">Mentors Needed in these Areas</div>
                  <p className="mt-1.5 text-sm text-[#E2E8F0]">
                    {ROADMAP_AND_TEAM_DATA.mentorsNeeded}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quiet Footer with Venture Summary & Mission (Slides 39 & 40) */}
      <footer className="bg-[#0F172A] text-white py-14 border-t border-[#1E293B]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pb-10 border-b border-white/10">
            <div className="lg:col-span-5">
              <div
                className="text-2xl font-bold tracking-tight text-white"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                {VENTURE_INFO.name}
              </div>
              <p className="mt-3 text-sm text-[#CBD5E1] leading-relaxed">
                {VENTURE_INFO.overview}
              </p>
            </div>

            <div className="lg:col-span-4">
              <div className="text-xs font-semibold text-[#6EE7B7]">Mission</div>
              <p className="mt-2 text-sm text-[#CBD5E1] leading-relaxed">{VENTURE_INFO.mission}</p>
            </div>

            <div className="lg:col-span-3">
              <div className="text-xs font-semibold text-[#6EE7B7]">Social / Economic Relevance</div>
              <p className="mt-2 text-sm text-[#CBD5E1] leading-relaxed">
                {VENTURE_INFO.socialEconomicRelevance}
              </p>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#94A3B8]">
            <div>
              {VENTURE_INFO.name} · {VENTURE_INFO.subtitle} · {VENTURE_INFO.institution}
            </div>
            <div>{VENTURE_INFO.program}</div>
          </div>
        </div>
      </footer>
    </>
  );
}
