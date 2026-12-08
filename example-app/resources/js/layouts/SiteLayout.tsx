import SiteLink from '../components/SiteLink';
import type { ReactNode } from 'react';

export const repository = 'https://github.com/rakmaster/wordmill';

/** Always the latest published release, so the site needn't change with each one. */
export const release = {
    download: `${repository}/releases/latest/download/Wordmill-macos.zip`,
    changelog: `${repository}/blob/main/CHANGELOG.md`,
    all: `${repository}/releases`,
};

export default function SiteLayout({ children }: { children: ReactNode }) {
    return (
        <div className="min-h-screen bg-paper font-sans text-ink antialiased selection:bg-rust/20">
            <header className="mx-auto flex max-w-6xl items-center justify-between px-6 py-6">
                <SiteLink href="/" className="font-serif text-2xl font-semibold tracking-tight">
                    Wordmill
                </SiteLink>
                <nav className="flex items-center gap-6 text-sm text-ink-soft">
                    <SiteLink href="/features" className="hidden hover:text-ink sm:inline">
                        Features
                    </SiteLink>
                    <SiteLink href="/features#audio" className="hidden hover:text-ink sm:inline">
                        Audio
                    </SiteLink>
                    <SiteLink
                        href="/#get"
                        className="rounded-full border border-ink/15 px-4 py-1.5 font-medium text-ink transition hover:border-ink/40"
                    >
                        Get Wordmill
                    </SiteLink>
                </nav>
            </header>

            <main>{children}</main>

            <footer className="border-t border-ink/10">
                <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-6 py-8 text-sm text-ink-soft sm:flex-row">
                    <span className="font-serif text-lg text-ink">Wordmill</span>
                    <nav aria-label="Footer" className="flex flex-wrap justify-center gap-x-6 gap-y-2">
                        <a
                            href={`${repository}/issues/new?template=bug.yml`}
                            className="underline decoration-ink/20 underline-offset-4 hover:decoration-ink"
                        >
                            Report a problem
                        </a>
                        <a
                            href={repository}
                            className="underline decoration-ink/20 underline-offset-4 hover:decoration-ink"
                        >
                            Source on GitHub
                        </a>
                    </nav>
                </div>
            </footer>
        </div>
    );
}
