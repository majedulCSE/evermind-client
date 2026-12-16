import Link from "next/link";
import { FaFacebookF, FaLinkedinIn, FaGithub } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import Logo from "@/components/Logo";
import { SITE_NAME, SOCIALS } from "@/lib/constants";

const icon = "rounded-xl border border-white/20 p-2.5 text-white/80 transition hover:bg-white/10 hover:text-white";

export default function Footer() {
  return (
    <footer className="bg-[#0b1226] text-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-3">
        <div>
          <Logo light />
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/70">
            A quiet place to write down what life taught you, and to learn from what it taught others.
          </p>
        </div>
        <div>
          <h4 className="mb-4 text-xs font-bold uppercase tracking-widest text-white/60">Explore</h4>
          <ul className="space-y-2.5 text-sm text-white/80">
            <li><Link href="/lessons" className="hover:text-white">Public Lessons</Link></li>
            <li><Link href="/pricing" className="hover:text-white">Pricing</Link></li>
            <li><Link href="/terms" className="hover:text-white">Terms &amp; Conditions</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="mb-4 text-xs font-bold uppercase tracking-widest text-white/60">Contact</h4>
          <p className="text-sm text-white/80">hello@evermind.dev</p>
          <div className="mt-4 flex items-center gap-3">
            <a href={SOCIALS.x} target="_blank" rel="noopener noreferrer" className={icon} aria-label="X"><FaXTwitter size={16} /></a>
            <a href={SOCIALS.facebook} target="_blank" rel="noopener noreferrer" className={icon} aria-label="Facebook"><FaFacebookF size={16} /></a>
            <a href={SOCIALS.linkedin} target="_blank" rel="noopener noreferrer" className={icon} aria-label="LinkedIn"><FaLinkedinIn size={16} /></a>
            <a href={SOCIALS.github} target="_blank" rel="noopener noreferrer" className={icon} aria-label="GitHub"><FaGithub size={16} /></a>
          </div>
        </div>
      </div>
      <div className="border-t border-white/10 py-4 text-center text-xs text-white/60">
        © {new Date().getFullYear()} {SITE_NAME}. All rights reserved.
      </div>
    </footer>
  );
}
