import type { ReferenceSheetTab } from './Modals';

interface FooterProps {
  onOpenDeploy: () => void;
  onOpenReference: (tab: ReferenceSheetTab) => void;
}

export function Footer({ onOpenDeploy, onOpenReference }: FooterProps) {
  return (
    <footer className="relative z-10 bg-[#0a0a0c] border-t border-white/[0.06]">
      <div className="mx-auto px-6 py-16 max-w-[77.5rem]">
        <div className="flex flex-col md:flex-row justify-between gap-10">
          <div>
            <span className="font-display text-sm font-semibold tracking-tight uppercase text-white">
              Nexus AI
            </span>
            <p className="text-sm mt-4 text-[#8c8880] max-w-[18rem] leading-relaxed">
              Cinematic AI agent experiences, deployed instantly across the cloud.
            </p>
          </div>

          <div className="flex gap-16 text-sm text-[#9c988f]">
            <div className="flex flex-col gap-3 items-start">
              <button
                type="button"
                onClick={onOpenDeploy}
                className="hover:text-white transition-colors cursor-pointer"
              >
                Deploy
              </button>
              <a href="#noema-board" className="hover:text-white transition-colors">
                Clusters
              </a>
              <a href="#collection" className="hover:text-white transition-colors">
                Enterprise
              </a>
            </div>

            <div className="flex flex-col gap-3 items-start">
              <button
                type="button"
                onClick={() => onOpenReference('documentation')}
                className="hover:text-white transition-colors cursor-pointer"
              >
                Documentation
              </button>
              <button
                type="button"
                onClick={() => onOpenReference('changelog')}
                className="hover:text-white transition-colors cursor-pointer"
              >
                Changelog
              </button>
              <a href="#integration" className="hover:text-white transition-colors">
                API
              </a>
            </div>
          </div>
        </div>

        <div className="mt-16 pt-6 border-t border-white/[0.05] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <p className="text-xs text-[#6f6c66]">© 2026 Nexus AI. All rights reserved.</p>
          <p className="text-xs text-[#6f6c66] font-mono">US-East · EU-Central · US-West</p>
        </div>
      </div>
    </footer>
  );
}
