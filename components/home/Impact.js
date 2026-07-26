const stats = [
  { value: "1,240+", label: "Credits pledged to date", tone: "text-ember" },
  { value: "86%", label: "Pledges approved within 48 hours", tone: "text-ledger" },
  { value: "37", label: "Campaigns funded and shipped", tone: "text-brass" },
  { value: "9", label: "Categories represented", tone: "text-paper" },
];

export default function Impact() {
  return (
    <section className="bg-ink text-paper py-20">
      <div className="container-foundry">
        <p className="eyebrow mb-2">Platform impact</p>
        <h2 className="font-display font-bold text-2xl sm:text-3xl mb-10 max-w-md">The shop floor, in numbers</h2>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((s) => (
            <div key={s.label} className="border-l-2 border-paper/15 pl-4">
              <p className={`font-display font-bold text-3xl sm:text-4xl stat-figure ${s.tone}`}>{s.value}</p>
              <p className="text-sm text-paper/55 mt-2 leading-snug">{s.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
