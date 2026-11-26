import { useState } from 'react';
import { Menu, X } from 'lucide-react';

interface TopNavProps {
  onOpenDeploy: () => void;
}

const NAV_LINKS = [
  { href: '#cinematic', label: 'The System' },
  { href: '#collection', label: 'Agents' },
  { href: '#craft', label: 'Architecture' },
  { href: '#integration', label: 'Integration' },
];

export function TopNav({ onOpenDeploy }: TopNavProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-[#0a0a0c]/90 border-b border-white/[0.06]">
      <nav
        aria-label="Primary navigation"
        className="mx-auto flex items-center justify-between gap-8 px-6 py-4 max-w-[77.5rem]"
      >
        {/* Zone 1: Single text element wordmark */}
        <a
          href="#cinematic"
          className="font-display text-sm font-semibold tracking-tight uppercase text-white whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#f5b8d0]"
        >
          Nexus AI
        </a>

        {/* Zone 2: Concise single-line navigation links */}
        <div className="hidden md:flex items-center gap-8 text-sm text-[#b8b4ae]">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="whitespace-nowrap shrink-0 hover:text-white transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#f5b8d0]"
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* Zone 3: Single primary action + mobile menu button */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenDeploy}
            className="text-sm font-medium px-4 py-2 rounded-full bg-[#ededed] text-[#141416] hover:bg-white transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f5b8d0]"
          >
            Deploy Now
          </button>
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-full border border-white/10 text-[#f4f2ef] hover:bg-white/10 transition-colors cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </nav>

      {/* Mobile drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#0e0e12] border-t border-white/[0.06] px-6 py-4">
          <div className="flex flex-col gap-3">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="py-2 text-sm text-[#d6d2cc] hover:text-white transition-colors"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
