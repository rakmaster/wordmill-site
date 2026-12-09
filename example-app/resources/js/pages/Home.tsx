import SiteLink from '../components/SiteLink';
import type { ReactNode } from 'react';

import SiteLayout, { release, repository } from '../layouts/SiteLayout';

const features = [
    {
        title: 'An outline that bends',
        body: 'Arrange parts, chapters and scenes in a tree. Drag to reorder, collapse what you are not working on, and let chapter numbers take care of themselves.',
    },
    {
        title: 'Edit here, see it there',
        body: 'Write one section at a time in Edit. Switch to Format to read the book as your readers will, page by page.',
    },
    {
        title: 'Characters and world notes',
        body: 'Keep character sheets with portraits and background entries beside the manuscript, and find every mention from the editor.',
    },
    {
        title: 'Spelling and grammar, checked offline',
        body: 'Grammar checking is built in, not a subscription add-on. Spelling and grammar mistakes are underlined as you type and fixed with a right-click. Your character and place names are never flagged, and not a word leaves your computer.',
    },
    {
        title: 'Front matter, done',
        body: 'Cover, title page and copyright are pinned above every outline, with the year, author, ISBN and edition filled in for you.',
    },
    {
        title: 'Find and replace, book-wide',
        body: 'Search the whole manuscript with highlighted matches and jump straight to the section that holds each one.',
    },
    {
        title: 'Words and pages, counted',
        body: 'The status bar tracks your word count and an estimated page count, leaving the front matter out of both.',
    },
    {
        title: 'Saved as you go',
        body: 'Once a book has a file, Wordmill saves it a few seconds after you change it and whenever you switch to another app. A crash or power cut never leaves a half-written book.',
    },
    {
        title: 'Bring it in, send it out',
        body: 'Open a Word or LibreOffice manuscript with its chapters intact. Export an EPUB ebook, a print-ready PDF, or a Word or ODT manuscript for agents and editors.',
    },
];

export default function Home() {
    return (
        <SiteLayout>
            <Hero />
            <Features />
            <FormatSpotlight />
            <AudioSpotlight />
            <GetWordmill />
        </SiteLayout>
    );
}

function Hero() {
    return (
        <section
            id="top"
            className="mx-auto grid max-w-6xl items-center gap-12 px-6 pt-8 pb-20 md:grid-cols-[1.1fr_1fr] md:pt-16"
        >
            <div className="flex flex-col gap-6">
                <p className="text-sm font-medium tracking-[0.18em] text-rust uppercase">Novel-writing software</p>
                <h1 className="font-serif text-5xl leading-[1.05] font-semibold text-balance sm:text-6xl">
                    Write the whole book in one quiet window.
                </h1>
                <p className="max-w-xl text-lg leading-relaxed text-ink-soft">
                    Wordmill keeps your outline, manuscript, characters and world notes side by side, shows the book the
                    way readers will see it, checks your spelling and grammar without sending a word anywhere, and, with an ElevenLabs subscription, can turn your dialogue into a
                    full-cast audiobook draft. A native desktop app, built in Rust.
                </p>
                <div className="flex flex-wrap gap-3 pt-2">
                    <a
                        href="#get"
                        className="rounded-full bg-rust px-6 py-3 font-medium text-paper shadow-sm transition hover:bg-rust-deep focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rust"
                    >
                        Get Wordmill
                    </a>
                    <SiteLink
                        href="/features"
                        className="rounded-full px-6 py-3 font-medium text-ink ring-1 ring-ink/15 transition hover:ring-ink/40"
                    >
                        See what it does
                    </SiteLink>
                </div>
            </div>

            <figure className="relative mx-auto w-full max-w-md md:max-w-none">
                <div className="absolute -inset-3 -rotate-2 rounded-sm bg-paper-deep" aria-hidden />
                <img
                    src="/images/wordmill-splash.jpg"
                    alt="Watercolor of a knight on a donkey facing a windmill beneath a cloudy sky, titled Wordmill"
                    width={1024}
                    height={1024}
                    className="relative rounded-sm shadow-[0_24px_60px_-20px_rgb(43_38_34/0.45)]"
                />
            </figure>
        </section>
    );
}

function Features() {
    return (
        <section id="features" className="scroll-mt-8 border-y border-ink/10 bg-paper-deep/50">
            <div className="mx-auto max-w-6xl px-6 py-20">
                <SectionHeading eyebrow="Features" title="Everything a long manuscript needs" />

                <div className="mt-12 grid gap-px overflow-hidden rounded-lg bg-ink/10 sm:grid-cols-2 lg:grid-cols-3">
                    {features.map((feature) => (
                        <article key={feature.title} className="flex flex-col gap-2 bg-paper p-6">
                            <h3 className="font-serif text-xl font-semibold">{feature.title}</h3>
                            <p className="text-sm leading-relaxed text-ink-soft">{feature.body}</p>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
}

function FormatSpotlight() {
    return (
        <Spotlight
            eyebrow="Format"
            title="See every screen before your readers do."
            points={[
                'Preview the ebook on a phone, e-reader or tablet, at small, medium or large text.',
                'The cover, title page and copyright get their own screens, and every part and chapter starts on a new one.',
                'Lone first and last lines are kept off the edges of a page.',
                'Choose the body font, chapter headings, scene-break symbol and justification. The style is saved with the book.',
                'Double-click any page to jump back and edit it.',
            ]}
        >
            <div className="mx-auto w-64 rounded-[2rem] bg-ink p-3 shadow-xl">
                <div className="flex aspect-[9/16] flex-col gap-3 rounded-[1.5rem] bg-[#fbf8f1] px-6 py-8 font-serif text-ink">
                    <p className="text-center text-xs tracking-[0.3em] text-ink-soft uppercase">Chapter Eight</p>
                    <p className="text-center text-xl font-semibold">The Mills of Montiel</p>
                    <p className="text-center text-ink-soft">❧</p>
                    <p className="hyphens-auto text-justify text-[13px] leading-relaxed">
                        <span className="float-left mr-1 text-4xl leading-[0.8] font-semibold">A</span>t that moment
                        they came in sight of thirty or forty windmills standing on the plain, and as soon as the knight
                        saw them he turned to his squire.
                    </p>
                    <p className="indent-4 hyphens-auto text-justify text-[13px] leading-relaxed">
                        &ldquo;Fortune is guiding our affairs better than we could have wished.&rdquo;
                    </p>
                    <p className="mt-auto text-center text-[11px] text-ink-soft">42</p>
                </div>
            </div>
        </Spotlight>
    );
}

function AudioSpotlight() {
    const lines = [
        { speaker: 'Narrator', text: 'The sails turned slowly against the evening sky.' },
        { speaker: 'Sancho', text: '“Those are windmills, your worship.”', guess: true },
        { speaker: 'Quixote', text: '“Giants, Sancho. Look at the length of their arms.”' },
    ];

    return (
        <Spotlight
            id="audio"
            eyebrow="Audio"
            title="Hear the book in your characters’ voices."
            reversed
            points={[
                'Dialogue is attributed automatically from speech verbs, action beats and back-and-forth. Guesses are highlighted so you can confirm them in one click.',
                'Use one narrator who performs every character, or give each character a voice of their own, picked from a searchable list with samples.',
                'Send a section or the whole book to ElevenLabs Text to Dialogue. Wordmill shows the character cost first and saves one MP3 per section beside the book.',
                'Audio is marked out of date when the text, speakers or voices change.',
            ]}
            note={
                <>
                    <strong className="font-semibold text-ink">Requires an ElevenLabs subscription.</strong> Wordmill
                    doesn’t create voices itself. It prepares the script and casting, then ElevenLabs generates the
                    audio using your own API key and your account’s credits.
                </>
            }
        >
            <div className="mx-auto flex w-full max-w-md flex-col gap-3 rounded-lg bg-[#fbf8f1] p-5 shadow-xl ring-1 ring-ink/10">
                <div className="flex items-center justify-between border-b border-ink/10 pb-3 text-xs text-ink-soft">
                    <span className="font-medium tracking-wide uppercase">Review and generate</span>
                    <span>Chapter 8</span>
                </div>
                {lines.map((line) => (
                    <div
                        key={line.speaker}
                        className={`flex flex-col gap-1 rounded-md p-3 ${line.guess ? 'bg-rust/10 ring-1 ring-rust/30' : ''}`}
                    >
                        <div className="flex items-center justify-between text-xs">
                            <span className="font-semibold text-slate">{line.speaker}</span>
                            {line.guess && (
                                <span className="rounded-full bg-paper px-2 py-0.5 text-rust ring-1 ring-rust/30">
                                    ✔ Confirm
                                </span>
                            )}
                        </div>
                        <p className="font-serif text-[15px] leading-snug">{line.text}</p>
                    </div>
                ))}
                <div className="mt-1 flex items-center justify-between rounded-md bg-ink px-4 py-2.5 text-sm text-paper">
                    <span>▶ Generate audio</span>
                    <span className="text-paper/60">MP3</span>
                </div>
            </div>
        </Spotlight>
    );
}

function GetWordmill() {
    return (
        <section id="get" className="scroll-mt-8 border-t border-ink/10 bg-ink text-paper">
            <div className="mx-auto grid max-w-6xl gap-10 px-6 py-20 md:grid-cols-2 md:items-center">
                <div className="flex flex-col gap-5">
                    <p className="text-sm font-medium tracking-[0.18em] text-[#e08a63] uppercase">Get Wordmill</p>
                    <h2 className="font-serif text-4xl font-semibold sm:text-5xl">Download Wordmill.</h2>
                    <p className="max-w-lg leading-relaxed text-paper/75">
                        The latest version, for Apple silicon and Intel Macs running macOS 11 or later. Unzip it and
                        drag Wordmill to your Applications folder.
                    </p>
                    <div className="max-w-lg rounded-lg bg-[#e08a63]/10 px-4 py-3 text-sm leading-relaxed text-paper/85 ring-1 ring-[#e08a63]/40">
                        <span className="font-semibold text-[#e08a63]">Early version.</span> Wordmill is pre-1.0, so
                        features, screens and the book file format may still change between releases. Keep backups of
                        your books; History in the app keeps saved versions alongside them.
                    </div>
                    <div className="flex flex-wrap items-center gap-3">
                        <a
                            href={release.download}
                            className="inline-block rounded-full bg-paper px-6 py-3 font-medium text-ink transition hover:bg-white"
                        >
                            macOS
                        </a>
                        <a href={release.windows} className="rounded-full bg-paper px-6 py-3 font-medium text-ink">
                            Windows x64
                        </a>
                        <a href={release.linux} className="rounded-full bg-paper px-6 py-3 font-medium text-ink">
                            Linux x64
                        </a>
                        <a
                            href={release.changelog}
                            className="rounded-full px-6 py-3 font-medium text-paper ring-1 ring-paper/25 transition hover:ring-paper/60"
                        >
                            What’s new
                        </a>
                    </div>
                    <p className="max-w-lg text-sm leading-relaxed text-paper/60">
                        Wordmill isn’t signed by Apple yet, so the first time you open it, right-click the app and
                        choose <span className="text-paper/90">Open</span>. Earlier versions are on the{' '}
                        <a
                            href={release.all}
                            className="underline decoration-paper/30 underline-offset-4 hover:decoration-paper"
                        >
                            releases page
                        </a>
                        .
                    </p>
                </div>

                <div className="flex flex-col gap-3">
                    <p className="text-sm text-paper/60">
                        Or build it from source on any platform, with a recent stable Rust toolchain:
                    </p>
                    <pre className="overflow-x-auto rounded-lg bg-black/40 p-6 font-mono text-sm leading-7 text-paper/90 ring-1 ring-paper/10">
                        <code>
                            <span className="text-paper/40">$ </span>git clone {repository}.git{'\n'}
                            <span className="text-paper/40">$ </span>cd wordmill{'\n'}
                            <span className="text-paper/40">$ </span>cargo run --release
                        </code>
                    </pre>
                </div>
            </div>
        </section>
    );
}

function SectionHeading({ eyebrow, title }: { eyebrow: string; title: string }) {
    return (
        <div className="flex flex-col gap-3">
            <p className="text-sm font-medium tracking-[0.18em] text-rust uppercase">{eyebrow}</p>
            <h2 className="max-w-2xl font-serif text-4xl font-semibold text-balance sm:text-5xl">{title}</h2>
        </div>
    );
}

function Spotlight({
    id,
    eyebrow,
    title,
    points,
    reversed = false,
    note,
    children,
}: {
    id?: string;
    eyebrow: string;
    title: string;
    points: string[];
    reversed?: boolean;
    note?: ReactNode;
    children: ReactNode;
}) {
    return (
        <section id={id} className="scroll-mt-8">
            <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 py-20 md:grid-cols-2">
                <div className={`flex flex-col gap-6 ${reversed ? 'md:order-2' : ''}`}>
                    <SectionHeading eyebrow={eyebrow} title={title} />
                    <ul className="flex flex-col gap-3">
                        {points.map((point) => (
                            <li key={point} className="flex gap-3 leading-relaxed text-ink-soft">
                                <span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-rust" aria-hidden />
                                {point}
                            </li>
                        ))}
                    </ul>
                    {note && (
                        <p className="rounded-md border-l-4 border-slate bg-slate/10 px-4 py-3 text-sm leading-relaxed text-ink-soft">
                            {note}
                        </p>
                    )}
                </div>
                <div className={reversed ? 'md:order-1' : ''}>{children}</div>
            </div>
        </section>
    );
}
