import SiteLink from '../components/SiteLink';
import SiteLayout from '../layouts/SiteLayout';

type Cell = boolean | string;

const rows: { label: string; wordmill: Cell; scrivener: Cell }[] = [
    { label: 'Price', wordmill: 'Free', scrivener: 'One-time purchase, per platform' },
    { label: 'macOS', wordmill: 'macOS 11 or later', scrivener: true },
    { label: 'Windows', wordmill: true, scrivener: true },
    { label: 'Linux', wordmill: true, scrivener: 'No (the old beta was discontinued)' },
    { label: 'iPhone and iPad', wordmill: false, scrivener: true },
    { label: 'Outline of parts, chapters and scenes', wordmill: true, scrivener: true },
    { label: 'Index cards', wordmill: true, scrivener: 'Corkboard' },
    { label: 'Character and world notes', wordmill: 'With mention lookup', scrivener: 'In the Binder' },
    {
        label: 'Live ebook preview on a phone, e-reader or tablet',
        wordmill: true,
        scrivener: 'Compile to see the result',
    },
    { label: 'Grammar checking built in, offline', wordmill: true, scrivener: 'Uses your system’s tools' },
    { label: 'EPUB, print PDF and Word manuscript export', wordmill: true, scrivener: true },
    { label: 'Saved versions with compare and restore', wordmill: true, scrivener: 'Snapshots' },
    { label: 'Plotlines, Snowflake worksheet and timeline', wordmill: true, scrivener: false },
    { label: 'Audiobook drafts', wordmill: 'With ElevenLabs', scrivener: false },
    { label: 'Research PDFs, images and web pages in the project', wordmill: 'Text notes only', scrivener: true },
    { label: 'Maturity', wordmill: 'Early, pre-1.0', scrivener: 'Mature, large community' },
];

const differences = [
    {
        title: 'You see the book as readers will.',
        body: 'Switch from Edit to Format and read your novel page by page, as it will look on a phone, an e-reader or a tablet. Change the body font, chapter headings or scene-break symbol and the preview follows at once. No compile step, no surprises.',
    },
    {
        title: 'Grammar checking is built in and offline.',
        body: 'Spelling and grammar mistakes are underlined as you type and fixed with a right-click. There’s no subscription add-on, nothing leaves your computer, and your character and place names are never flagged.',
    },
    {
        title: 'It runs on Linux.',
        body: 'Native builds for macOS, Windows and Linux, and the same .novel file opens on all three.',
    },
    {
        title: 'Planning tools beside the manuscript.',
        body: 'Plotline notes, a Snowflake worksheet, and a timeline that orders scenes and offstage events separately from the manuscript.',
    },
    {
        title: 'Front matter, already done.',
        body: 'The cover, title page and copyright page are pinned above the outline, with the year, author, ISBN and edition filled in.',
    },
    {
        title: 'Hear your characters.',
        body: 'With your own ElevenLabs subscription, Wordmill works out who says each line and generates a full-cast audiobook draft, one MP3 per section.',
    },
    {
        title: 'For writers who live at a keyboard.',
        body: 'Dark mode, a distraction-free Focus View, vi keys and a terminal-style editor.',
    },
];

const scrivenerStrengths = [
    ['You write on an iPad or iPhone.', 'Scrivener has iOS apps with sync. Wordmill is desktop only.'],
    [
        'You keep a lot of research inside your project.',
        'Scrivener’s Binder stores PDFs, images and web pages next to the manuscript.',
    ],
    [
        'You need fine control over output.',
        'Scrivener’s Compile handles screenplays, academic formats and very custom layouts. Wordmill is built for novels.',
    ],
    [
        'You want something proven.',
        'Scrivener is mature, with a big community and many tutorials. Wordmill is pre-1.0, so features and the book file format can still change. Keep backups.',
    ],
];

export default function ScrivenerAlternative() {
    return (
        <SiteLayout>
            <section className="mx-auto max-w-4xl px-6 pt-10 pb-6 md:pt-16">
                <p className="text-sm font-medium tracking-[0.18em] text-rust uppercase">Compare</p>
                <h1 className="mt-3 font-serif text-5xl leading-[1.05] font-semibold text-balance sm:text-6xl">
                    Wordmill vs. Scrivener
                </h1>
                <p className="mt-6 text-lg leading-relaxed text-ink-soft">
                    Scrivener has been the standard novel-writing app for nearly two decades, and for good reason.
                    Wordmill is a newer, free desktop app with a different focus: it shows you the finished book while
                    you write it. Here’s an honest look at where each one fits.
                </p>
            </section>

            <section className="mx-auto max-w-4xl px-6 py-10">
                <h2 className="font-serif text-3xl font-semibold">At a glance</h2>
                <div className="mt-6 overflow-x-auto rounded-lg ring-1 ring-ink/10">
                    <table className="w-full text-left text-sm">
                        <thead className="bg-paper-deep/60">
                            <tr>
                                <th className="px-4 py-3 font-medium" scope="col">
                                    <span className="sr-only">Feature</span>
                                </th>
                                <th className="px-4 py-3 font-serif text-base font-semibold" scope="col">
                                    Wordmill
                                </th>
                                <th className="px-4 py-3 font-serif text-base font-semibold" scope="col">
                                    Scrivener 3
                                </th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-ink/10">
                            {rows.map((row) => (
                                <tr key={row.label}>
                                    <th className="px-4 py-3 font-normal text-ink" scope="row">
                                        {row.label}
                                    </th>
                                    <td className="px-4 py-3 text-ink-soft">
                                        <Value cell={row.wordmill} />
                                    </td>
                                    <td className="px-4 py-3 text-ink-soft">
                                        <Value cell={row.scrivener} />
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </section>

            <section className="border-t border-ink/10 bg-paper-deep/50">
                <div className="mx-auto max-w-4xl px-6 py-16">
                    <h2 className="font-serif text-3xl font-semibold">Where Wordmill is different</h2>
                    <dl className="mt-8 grid gap-8 sm:grid-cols-2">
                        {differences.map((item) => (
                            <div key={item.title}>
                                <dt className="font-serif text-xl font-semibold">{item.title}</dt>
                                <dd className="mt-2 leading-relaxed text-ink-soft">{item.body}</dd>
                            </div>
                        ))}
                    </dl>
                    <SiteLink href="/features" className="mt-8 inline-block font-medium text-rust underline">
                        See every feature
                    </SiteLink>
                </div>
            </section>

            <section className="border-t border-ink/10">
                <div className="mx-auto max-w-4xl px-6 py-16">
                    <h2 className="font-serif text-3xl font-semibold">Where Scrivener is the better choice</h2>
                    <ul className="mt-6 flex flex-col gap-4">
                        {scrivenerStrengths.map(([title, body]) => (
                            <li key={title} className="leading-relaxed text-ink-soft">
                                <strong className="font-semibold text-ink">{title}</strong> {body}
                            </li>
                        ))}
                    </ul>
                </div>
            </section>

            <section className="border-t border-ink/10 bg-paper-deep/50">
                <div className="mx-auto max-w-4xl px-6 py-16">
                    <h2 className="font-serif text-3xl font-semibold">Switching from Scrivener</h2>
                    <ol className="mt-6 list-decimal space-y-3 pl-6 text-lg leading-relaxed text-ink-soft">
                        <li>In Scrivener, compile your manuscript to Word (.docx), with section titles as headings.</li>
                        <li>
                            In Wordmill, choose File → Import Word or ODT document. The headings become your outline of
                            parts, chapters and scenes.
                        </li>
                        <li>Check the outline, then save your .novel file.</li>
                    </ol>
                    <p className="mt-6 leading-relaxed text-ink-soft">
                        Wordmill is free, so trying it costs nothing. Keep your Scrivener project as it is until you’ve
                        decided.
                    </p>
                </div>
            </section>

            <section className="border-t border-ink/10">
                <div className="mx-auto flex max-w-4xl flex-col items-start justify-between gap-6 px-6 py-16 md:flex-row md:items-center">
                    <h2 className="font-serif text-4xl font-semibold">Try Wordmill for free.</h2>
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

function Value({ cell }: { cell: Cell }) {
    if (cell === true) {
        return (
            <span className="font-medium text-ink" aria-label="Yes">
                ✓
            </span>
        );
    }

    if (cell === false) {
        return <span aria-label="No">—</span>;
    }

    return <>{cell}</>;
}
