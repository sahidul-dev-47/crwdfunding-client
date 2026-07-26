import Link from "next/link";
import { Flame } from "lucide-react";
import { GithubIcon, LinkedinIcon, FacebookIcon } from "@/components/ui/SocialIcons";

const socials = [
  { href: process.env.NEXT_PUBLIC_SOCIAL_GITHUB || "#", icon: GithubIcon, label: "GitHub" },
  { href: process.env.NEXT_PUBLIC_SOCIAL_LINKEDIN || "#", icon: LinkedinIcon, label: "LinkedIn" },
  { href: process.env.NEXT_PUBLIC_SOCIAL_FACEBOOK || "#", icon: FacebookIcon, label: "Facebook" },
];

export default function Footer() {
  return (
    <footer className="bg-ink text-paper/70 mt-24">
      <div className="container-foundry py-14">
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-10">
          <div className="max-w-xs">
            <Link href="/" className="flex items-center gap-2 font-display font-bold text-lg text-paper">
              <span className="size-7 rounded-control bg-ember text-ink flex items-center justify-center">
                <Flame className="size-4" strokeWidth={2.5} />
              </span>
              Forge
            </Link>
            <p className="text-sm mt-3 leading-relaxed">
              A workshop for ideas that need backing. Creators launch, supporters back with credits, and
              campaigns get built in the open.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-10 sm:gap-16">
            <div>
              <p className="eyebrow mb-3">Platform</p>
              <ul className="space-y-2 text-sm">
                <li><Link href="/explore" className="hover:text-paper transition-colors">Explore campaigns</Link></li>
                <li><Link href="/register" className="hover:text-paper transition-colors">Start a campaign</Link></li>
                <li><Link href="/login" className="hover:text-paper transition-colors">Log in</Link></li>
              </ul>
            </div>
            <div>
              <p className="eyebrow mb-3">Connect</p>
              <div className="flex gap-2">
                {socials.map(({ href, icon: Icon, label }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={label}
                    className="size-9 rounded-control border border-paper/15 flex items-center justify-center hover:border-ember hover:text-ember transition-colors"
                  >
                    <Icon className="size-4" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="hairline-dark mt-10 mb-6" />
        <p className="text-xs text-paper/40">© {new Date().getFullYear()} Forge. Built as a MERN job assessment project.</p>
      </div>
    </footer>
  );
}
