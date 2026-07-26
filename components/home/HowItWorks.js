import { FileText, Coins, Hammer, PackageCheck } from "lucide-react";

const steps = [
  {
    n: "01",
    icon: FileText,
    title: "Post the spec",
    body: "Creators outline the goal, minimum pledge, deadline, and what backers get in return.",
  },
  {
    n: "02",
    icon: Coins,
    title: "Backers pledge credits",
    body: "Supporters commit credits toward campaigns they want built. Pledges sit in escrow, pending approval.",
  },
  {
    n: "03",
    icon: Hammer,
    title: "Creator confirms the pledge",
    body: "Approved pledges add straight to the raised total. Declined ones refund automatically — no disputes.",
  },
  {
    n: "04",
    icon: PackageCheck,
    title: "Funds get withdrawn, built gets shipped",
    body: "Once a campaign clears its minimum, the creator withdraws and the build moves from spec to reality.",
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="container-foundry py-20 scroll-mt-20">
      <p className="eyebrow mb-2">The process</p>
      <h2 className="font-display font-bold text-2xl sm:text-3xl mb-10 max-w-md">How a campaign moves from idea to funded</h2>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-px bg-ink/10 rounded-card overflow-hidden border border-ink/10">
        {steps.map(({ n, icon: Icon, title, body }) => (
          <div key={n} className="bg-paper p-6">
            <div className="flex items-center justify-between mb-6">
              <span className="stat-figure text-xs text-ink/35">{n}</span>
              <Icon className="size-5 text-ember" />
            </div>
            <h3 className="font-display font-semibold text-ink mb-2">{title}</h3>
            <p className="text-sm text-ink/60 leading-relaxed">{body}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
