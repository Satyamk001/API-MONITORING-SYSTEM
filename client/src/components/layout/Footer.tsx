import Button from '@/components/shared/Button';
import { FOOTER_LINKS } from '@/constants/navigation';

function Footer() {
  return (
    <footer id="contact" className="border-t border-[#2a2a2a] bg-dark-panel px-8 py-16 lg:px-16 xl:px-24">
      <div className="mb-12 flex flex-col justify-between gap-8 md:flex-row md:items-start">
        <div>
          <a
            href="/"
            className="font-display text-xl font-bold uppercase text-white"
            aria-label="APIScope home"
          >
            APISCOPE<span className="text-accent">.</span>
          </a>
          <p className="mt-1 text-sm text-[#888]">
            Full-stack API observability for engineering teams.
          </p>
        </div>

        <Button variant="primary" size="sm">
          Request Access
        </Button>
      </div>

      <div className="grid gap-8 sm:grid-cols-2 md:grid-cols-4">
        {Object.entries(FOOTER_LINKS).map(([group, links]) => (
          <div key={group}>
            <h2 className="mb-4 font-mono text-[10px] uppercase tracking-widest text-[#666]">
              {group}
            </h2>
            {links.map((link) => (
              <a
                key={`${group}-${link.href}-${link.label}`}
                href={link.href}
                className="mb-2 block text-sm text-[#888] transition-colors duration-150 hover:text-white"
              >
                {link.label}
              </a>
            ))}
          </div>
        ))}
      </div>

      <div className="mt-8 flex flex-col justify-between gap-5 border-t border-[#2a2a2a] pt-8 md:flex-row md:items-center">
        <p className="font-mono text-[10px] uppercase tracking-widest text-[#555]">
          © 2024 APISCOPE, INC. ALL RIGHTS RESERVED.
        </p>
        <div className="flex flex-wrap gap-6 font-mono text-[10px] uppercase tracking-widest text-[#555]">
          <a href="/privacy" className="transition-colors duration-150 hover:text-white">
            Privacy Policy
          </a>
          <a href="/terms" className="transition-colors duration-150 hover:text-white">
            Terms
          </a>
          <a href="/status" className="transition-colors duration-150 hover:text-white">
            Status
          </a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
