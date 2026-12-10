import { usePage } from '@inertiajs/react';

import SiteLink from '../components/SiteLink';
import SiteLayout, { repository } from '../layouts/SiteLayout';

const guides = {
    writing: {
        title: 'Write and organize a manuscript',
        steps: [
            'Choose New book, then save the .novel file. In Text → Edit, add parts, chapters, and scenes in the outline. Drag sections to change the order. Chapter numbers update automatically.',
            'Select a section to write or edit its synopsis. Use the right formatting column for headings, emphasis and lists. Add private notes with Add note or Cmd/Ctrl+Shift+N. Notes stay out of exports and word counts.',
            'Open Find & Replace from Edit or with Cmd/Ctrl+R. Right-click underlined spelling or grammar issues for suggestions. Use Settings → Grammar to manage checks.',
            'Click the word count for an optional length goal, finish date, writing log, or sprint. Focus View opens the manuscript full screen with the outline and formatting columns available from their chevrons.',
            'Use Cards to rearrange sections by synopsis. In Characters and Background, look up mentions and appearances. Plot keeps plotline notes and a Snowflake worksheet. Timeline orders scenes and offstage events independently of the manuscript.',
        ],
        image: 'edit',
    },
    formatting: {
        title: 'Preview and format a book',
        steps: [
            'Open Text → Format and choose a phone, e-reader, or tablet preview. Adjust text size to see the book reflow. Use the left thumbnails to move between pages.',
            'Use Book style in the right column to set the body font, chapter headings, scene breaks, first paragraphs, and justification.',
            'Select text in the preview to apply manuscript formatting in the Selection controls. Double-click a page to edit its text.',
            'Use Cover, Title page, and Copyright above the outline to set up front matter. EPUB and PDF use the book’s saved style.',
        ],
        image: 'format',
    },
    'import-export': {
        title: 'Import and export a manuscript',
        steps: [
            'Use File → Import Word or ODT document to start a book from an existing manuscript. Headings form the outline. To bring in Markdown or text notes, choose Import outline & notes.',
            'Use File to export EPUB, PDF, Word, ODT, Markdown, or plain text. Word and ODT exports use standard manuscript format. Set contact details under Settings → Manuscripts before exporting for an agent or editor.',
            'Keep the .novel file as your editable project. Store a backup of it and its adjacent versions folder before sending out exported copies.',
        ],
    },
    'export-pdf': {
        title: 'Export a reading or print PDF',
        steps: [
            'Open File → Export PDF. Choose Letter or A4 for a reading copy, or a trim size for a print interior.',
            'For print sizes, turn on right-hand chapter openings if your printer calls for them. Wordmill adds blank pages where needed.',
            'Review the exported PDF for heading placement, margins, and page numbers. Prepare a separate cover when the printer requests one.',
        ],
    },
    audio: {
        title: 'Set up and generate an audiobook draft',
        steps: [
            'Connect your ElevenLabs account in Settings → Audio service. In Text → Audio → Setup, choose a narrator or full cast, assign voices, and preview samples.',
            'Set model and stability in Voice settings. Add pronunciation or emphasis rules in Setup.',
            'Open Review and Generate. Check flagged speaker assignments and use Edit for audio for alternate readings, tags, or pauses. Add spoken titles and lead-ins or lead-outs in the right column.',
            'Generate a section or the whole book. Review the estimated credit use before confirming. Wordmill stores MP3s beside the saved book. Use Export to save the script and dialogue request files.',
        ],
        image: 'audio',
    },
    versions: {
        title: 'Save, compare, and restore versions',
        steps: [
            'Save your book, then open Versions in the rail. Name a snapshot and choose Save version. Wordmill also keeps an automatic snapshot before the first save of each day.',
            'Select a saved version. Compare saved and current text side by side or show unchanged sections.',
            'Restore a single section, restore the whole version, or open it as a copy. Before replacing the whole book, Wordmill saves a snapshot of its current state.',
            'Back up the .novel file and its adjacent versions folder together. Copy any generated audio folder you want to keep.',
        ],
        image: 'history',
    },
    reporting: {
        title: 'Report a problem',
        steps: [
            'In Wordmill, choose Help → Report a Problem. Wordmill opens a GitHub issue form with the app version and operating system filled in.',
            'Sign in to GitHub to submit the report. Describe what happened, what you expected, and how to reproduce it. Remove private manuscript text and personal details before submitting.',
        ],
    },
};

type Guide = { title: string; steps: string[]; image?: string };

export default function HowTo() {
    const slug = usePage().url.split('?')[0].split('/').filter(Boolean)[1] as keyof typeof guides | undefined;
    const guide: Guide | undefined = slug ? guides[slug] : undefined;

    return (
        <SiteLayout>
            <section className="mx-auto max-w-4xl px-6 py-14">
                {guide && <SiteLink href="/how-to" className="text-sm font-medium text-rust">All how-to guides</SiteLink>}
                <h1 className="my-5 font-serif text-5xl font-semibold">{guide?.title ?? 'Wordmill how-to guides'}</h1>
                {guide ? (
                    <>
                        <ol className="list-decimal space-y-5 pl-6 text-lg leading-relaxed text-ink-soft">
                            {guide.steps.map((step) => <li key={step}>{step}</li>)}
                        </ol>
                        {guide.image && <img className="mt-10 w-full rounded-xl ring-1 ring-ink/10" src={`/images/features/${guide.image}.png`} alt={guide.title} />}
                        {slug === 'reporting' && (
                            <div className="mt-8 space-y-4">
                                <a className="text-rust underline" href={`${repository}/issues/new?template=bug.yml`}>Open the GitHub report form</a>
                                <p className="text-ink-soft">
                                    If you don’t have a GitHub account, email{' '}
                                    <a className="text-rust underline" href="mailto:support@wordmill.app?subject=Wordmill%20problem">support@wordmill.app</a>.
                                    Include your Wordmill version, operating system, and the steps to reproduce the problem.
                                </p>
                            </div>
                        )}
                    </>
                ) : (
                    <ul className="grid gap-3 sm:grid-cols-2">
                        {Object.entries(guides).map(([key, item]) => (
                            <li key={key}>
                                <SiteLink className="block rounded-xl bg-paper-deep/50 px-5 py-4 text-ink ring-1 ring-ink/10 hover:text-rust" href={`/how-to/${key}`}>{item.title}</SiteLink>
                            </li>
                        ))}
                    </ul>
                )}
            </section>
        </SiteLayout>
    );
}
