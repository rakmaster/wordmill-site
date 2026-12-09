import SiteLink from '../components/SiteLink';
import { useState } from 'react';

import SiteLayout from '../layouts/SiteLayout';

interface Feature {
    id: string;
    eyebrow: string;
    title: string;
    body: string;
    points: string[];
    screenshot?: { file: string; alt: string };
    note?: string;
}

const features: Feature[] = [
    {
        id: 'edit',
        eyebrow: 'Edit',
        title: 'Your outline and your manuscript, side by side.',
        body: 'The outline is the book. Each part, chapter and scene in the tree holds its own text, so the structure and the manuscript can never drift apart.',
        points: [
            'Drag sections to rearrange them, collapse the parts you are not working on, and let chapter numbers follow.',
            'Write one section at a time, with bold, italic, underline, headings and lists.',
            'An icon rail switches between Text, Cards, Characters, Background, Timeline, Plot and Versions. Text includes Edit, Format and Audio.',
            'The status bar keeps a running word count and an estimated page count.',
        ],
        screenshot: {
            file: 'edit',
            alt: 'The Edit tab, with the outline on the left and a chapter open in the editor',
        },
    },
    {
        id: 'format',
        eyebrow: 'Format',
        title: 'Read the book the way your readers will.',
        body: 'The Format tab lays the book out as an ebook, screen by screen, so you can see where chapters fall and how the pages read.',
        points: [
            'Preview on a phone, e-reader or tablet, at small, medium or large text.',
            'Every part and chapter starts on a new screen, and lone first or last lines are avoided.',
            'Set the body font, chapter heading style, heading alignment, scene-break symbol, first-paragraph style and justification. The style is saved with the book.',
            'Format selected text directly in the preview, or double-click a page to open the section in Edit.',
        ],
        screenshot: { file: 'format', alt: 'The Format tab showing ebook pages on an e-reader with page thumbnails' },
    },
    {
        id: 'import-export',
        eyebrow: 'Import & Export',
        title: 'Bring your draft in. Send the book out.',
        body: 'Start from the manuscript you already have, and finish with the files that stores, printers, agents and editors ask for.',
        points: [
            'Open a Word (.docx) or LibreOffice (.odt) manuscript as a new book. Its headings become parts and chapters, and italics, bold, lists and scene breaks come with it.',
            'Export an EPUB 3 ebook laid out like the Format tab, for Apple Books, Kobo, Google Play Books and Kindle.',
            'Export a PDF: a reading copy at Letter or A4, or a print-ready interior from 5 × 8 to 6 × 9 inches with mirrored margins, running heads and embedded fonts.',
            'Export a Word or ODT manuscript in standard manuscript format, with your contact details on the title page.',
            'Import outlines and notes from Markdown or plain text, and export manuscripts in either format.',
        ],
    },
    {
        id: 'front-matter',
        eyebrow: 'Front matter',
        title: 'Cover, title page and copyright, built in.',
        body: 'Every book starts with the three pages publishers expect. They are pinned above the outline, can’t be moved or deleted, and don’t count toward your words.',
        points: [
            'Choose or drop in a JPG or PNG cover.',
            'Fill in title, subtitle, author and publisher once.',
            'Pick All rights reserved, Creative Commons, Public domain or your own text. The year, author, ISBN and edition are filled in for you.',
        ],
        screenshot: { file: 'front-matter', alt: 'The copyright page settings for a book' },
    },
    {
        id: 'characters',
        eyebrow: 'Characters',
        title: 'Keep the cast within reach.',
        body: 'Character sheets live beside the manuscript, with a portrait, role, description, synopsis and notes for everyone in the story.',
        points: [
            'Give characters nicknames and other names, and Wordmill counts them all as mentions.',
            'Search the manuscript for every scene a character appears in.',
            'Add a voice direction for audiobook drafts.',
        ],
        screenshot: { file: 'characters', alt: 'A character sheet with a portrait, role and description' },
    },
    {
        id: 'background',
        eyebrow: 'Background',
        title: 'World notes, filed where you can find them.',
        body: 'Places, timelines, themes, research and style notes, organized by category and searchable from the manuscript just like characters.',
        points: [
            'Start from suggested categories for your genre, or make your own.',
            'Entries take other names too, such as a place’s old name or a god’s regional names.',
        ],
        screenshot: { file: 'background', alt: 'Background entries grouped by category' },
    },
    {
        id: 'spellcheck',
        eyebrow: 'Spellcheck',
        title: 'A spellchecker that knows your cast.',
        body: 'An offline dictionary that already knows your character and place names, so invented words aren’t flagged on every page.',
        points: [
            'Right-click a word for suggestions, to ignore it for the session, or to add it to the dictionary.',
            'Possessives are handled properly, so Sancho’s and Sanchos’ are fine.',
            'Find and Replace searches the whole book, highlights each match and jumps to its section.',
        ],
        screenshot: { file: 'spellcheck', alt: 'A misspelled word with spelling suggestions in a right-click menu' },
    },
    {
        id: 'grammar',
        eyebrow: 'Grammar',
        title: 'Grammar checking, built in and offline.',
        body: 'Wordmill checks your grammar as you write, with no subscription, account or browser extension. The checker runs on your computer, so your manuscript is never uploaded.',
        points: [
            'Doubled words, a / an mix-ups, stray capitals, wrong plurals, doubled spaces and unclosed quotes are underlined in blue, separate from spelling.',
            'Right-click a problem to see what’s wrong and apply a fix, ignore it for the session, or turn that check off.',
            'Tuned for fiction: style advice is left out, and so are checks that trip over dialogue. Your character and place names are never flagged.',
            'Turn grammar checking off, or turn individual checks back on, in Settings.',
        ],
        note: 'Grammar checking is powered by Harper, an open-source grammar checker.',
    },
    {
        id: 'audio',
        eyebrow: 'Audio',
        title: 'Hear the book in your characters’ voices.',
        body: 'Wordmill turns your manuscript into a script ready for ElevenLabs, deciding who says each line and letting you check its guesses.',
        points: [
            'Choose one narrator who performs everyone, or a full cast with a voice for each character, picked from a searchable list with samples.',
            'Dialogue is attributed from speech verbs, action beats and back-and-forth. Guesses are highlighted, with a one-click Confirm.',
            'Generate one section or the whole book. Wordmill shows the character cost first and saves an MP3 per section beside the book.',
            'A built-in checklist walks you through connecting, casting, reviewing and generating.',
        ],
        note: 'Requires an ElevenLabs subscription. Wordmill doesn’t create voices itself. ElevenLabs generates the audio using your own API key and your account’s credits.',
        screenshot: {
            file: 'audio',
            alt: 'The Review and generate page, with dialogue lines attributed to characters',
        },
    },
    {
        id: 'cards', eyebrow: 'Cards', title: 'Rearrange the book by synopsis.',
        body: 'Chapter and scene cards show the outline as a board. Drag cards to move sections and double-click to open them.',
        points: ['Choose a card size and color by status, point of view, or plotline.', 'Use section status, POV, labels, and plotline filters across the outline and cards.'],
        screenshot: { file: 'cards', alt: 'Chapter cards grouped by part' },
    },
    {
        id: 'timeline', eyebrow: 'Timeline', title: 'See what happens when.',
        body: 'Place scenes and offstage events in story order independently of the manuscript.',
        points: ['Set times in your own words, link events to a section, and drag moments into chronological order.'],
        screenshot: { file: 'timeline', alt: 'Timeline showing chapters and offstage events' },
    },
    {
        id: 'plot', eyebrow: 'Plot', title: 'Track the threads across scenes.',
        body: 'Plotlines tracks story threads in a section-by-section grid. Snowflake takes you from a premise to characters and scenes.',
        points: ['Add plotline membership and notes per section.', 'Record facts, track appearances and run story checks for name variations and conflicting facts.'],
        screenshot: { file: 'plot', alt: 'Plotline grid and the Snowflake tab' },
    },
    {
        id: 'sessions', eyebrow: 'Focus & writing sessions', title: 'Make space for the next page.',
        body: 'Focus View keeps the current section and synopsis in view. Open the outline or formatting when you need it.',
        points: ['Use Find & Replace across the book and keep inline notes out of exports.', 'Open the word count for an optional length target, deadline, writing log and timed sprint.'],
        screenshot: { file: 'focus', alt: 'Focus View with the manuscript centered' },
    },
    {
        id: 'versions', eyebrow: 'Versions', title: 'Go back to an earlier draft.',
        body: 'Save named versions, or use the automatic snapshot Wordmill keeps before the first save each day.',
        points: ['Compare saved and current text side by side.', 'Restore one section or the whole book, or open an old version as a separate copy.', 'Wordmill saves edits automatically and keeps the project on your device.'],
        screenshot: { file: 'history', alt: 'Saved and current manuscript compared side by side' },
    },
    {
        id: 'help', eyebrow: 'Help', title: 'Find the next step.',
        body: 'Start with the in-app walkthrough, use contextual help in Settings and workspace panels, or open the web guides from Help.',
        points: ['Check for updates in Settings or use Help to report a problem.'],
    },
];

export default function Features() {
    return (
        <SiteLayout>
            <section className="mx-auto max-w-6xl px-6 pt-10 pb-6 md:pt-16">
                <p className="text-sm font-medium tracking-[0.18em] text-rust uppercase">Features</p>
                <h1 className="mt-3 max-w-3xl font-serif text-5xl leading-[1.05] font-semibold text-balance sm:text-6xl">
                    A closer look at Wordmill.
                </h1>
                <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ink-soft">
                    From the first outline to a finished ebook, a print-ready PDF and an audiobook draft. The book in these
                    screenshots is a sample made for this page.
                </p>
                <nav className="mt-8 flex flex-wrap gap-2 text-sm">
                    {features.map((feature) => (
                        <a
                            key={feature.id}
                            href={`#${feature.id}`}
                            className="rounded-full px-3.5 py-1.5 text-ink-soft ring-1 ring-ink/15 transition hover:text-ink hover:ring-ink/40"
                        >
                            {feature.eyebrow}
                        </a>
                    ))}
                </nav>
            </section>

            <div className="mx-auto max-w-6xl px-6 pb-8">
                <SiteLink href="/how-to" className="font-medium text-rust underline">Browse the how-to guides</SiteLink>
            </div>
            {features.map((feature, index) => (
                <FeatureSection key={feature.id} feature={feature} shaded={index % 2 === 1} />
            ))}

            <section className="border-t border-ink/10">
                <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-6 py-16 md:flex-row md:items-center">
                    <h2 className="font-serif text-4xl font-semibold">Ready to start writing?</h2>
                    <SiteLink
                        href="/#get"
                        className="rounded-full bg-rust px-6 py-3 font-medium text-paper shadow-sm transition hover:bg-rust-deep"
                    >
                        Get Wordmill
                    </SiteLink>
                </div>
            </section>
        </SiteLayout>
    );
}

function FeatureSection({ feature, shaded }: { feature: Feature; shaded: boolean }) {
    return (
        <section id={feature.id} className={`scroll-mt-8 border-t border-ink/10 ${shaded ? 'bg-paper-deep/50' : ''}`}>
            <div className="mx-auto flex max-w-6xl flex-col gap-10 px-6 py-20">
                <div className="grid gap-8 md:grid-cols-[1fr_1.2fr]">
                    <div className="flex flex-col gap-4">
                        <p className="text-sm font-medium tracking-[0.18em] text-rust uppercase">{feature.eyebrow}</p>
                        <h2 className="font-serif text-4xl font-semibold text-balance">{feature.title}</h2>
                    </div>
                    <div className="flex flex-col gap-5">
                        <p className="text-lg leading-relaxed text-ink-soft">{feature.body}</p>
                        <ul className="flex flex-col gap-2.5">
                            {feature.points.map((point) => (
                                <li key={point} className="flex gap-3 leading-relaxed text-ink-soft">
                                    <span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-rust" aria-hidden />
                                    {point}
                                </li>
                            ))}
                        </ul>
                        {feature.note && (
                            <p className="rounded-md border-l-4 border-slate bg-slate/10 px-4 py-3 text-sm leading-relaxed text-ink-soft">
                                {feature.note}
                            </p>
                        )}
                    </div>
                </div>

                {feature.screenshot && <Screenshot file={feature.screenshot.file} alt={feature.screenshot.alt} />}
            </div>
        </section>
    );
}

function Screenshot({ file, alt }: { file: string; alt: string }) {
    const [missing, setMissing] = useState(false);

    return (
        <figure className="overflow-hidden rounded-xl bg-ink/5 shadow-[0_30px_80px_-30px_rgb(43_38_34/0.5)] ring-1 ring-ink/10">
            {missing ? (
                <div className="flex aspect-[1280/820] items-center justify-center p-6 text-center text-sm text-ink-soft">
                    Screenshot coming soon: {alt}
                </div>
            ) : (
                <img
                    src={`/images/features/${file}.png`}
                    alt={alt}
                    width={1280}
                    height={820}
                    loading="lazy"
                    onError={() => setMissing(true)}
                    className="block h-auto w-full"
                />
            )}
        </figure>
    );
}
