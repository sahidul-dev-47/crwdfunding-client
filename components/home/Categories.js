import Link from "next/link";
import { Cpu, Palette, Users, HeartPulse, BookOpen, Sprout } from "lucide-react";

const categories = [
  { name: "Technology", icon: Cpu },
  { name: "Art", icon: Palette },
  { name: "Community", icon: Users },
  { name: "Health", icon: HeartPulse },
  { name: "Education", icon: BookOpen },
  { name: "Environment", icon: Sprout },
];

export default function Categories() {
  return (
    <section className="container-foundry py-20">
      <p className="eyebrow mb-2">Browse the floor</p>
      <h2 className="font-display font-bold text-2xl sm:text-3xl mb-10">Explore by category</h2>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
        {categories.map(({ name, icon: Icon }) => (
          <Link
            key={name}
            href={`/explore?category=${encodeURIComponent(name)}`}
            className="group flex flex-col items-center gap-3 p-5 bg-white/60 border border-ink/10 rounded-card hover:border-ember/40 hover:-translate-y-0.5 transition-all"
          >
            <span className="size-10 rounded-full bg-ink/6 group-hover:bg-ember-soft flex items-center justify-center transition-colors">
              <Icon className="size-4.5 text-ink/60 group-hover:text-ember-dim transition-colors" />
            </span>
            <span className="text-sm font-medium text-ink text-center">{name}</span>
          </Link>
        ))}
      </div>
    </section>
  );
}
