use laravel::prelude::*;

use crate::http::head;

pub fn routes(route: &mut Router) {
    route.inertia("/", "Home").with_head(head::home());
    route.inertia("/features", "Features").with_head(head::features());
    route
        .inertia("/scrivener-alternative", "ScrivenerAlternative")
        .with_head(head::scrivener_alternative());

    route.inertia("/how-to", "HowTo").with_head(head::guides());
    route.inertia("/how-to/writing", "HowTo").with_head(head::guide(
        "Writing",
        "How to write and organize a novel in Wordmill: parts, chapters and scenes, synopses, \
         private notes, find and replace, word-count goals, cards, characters, plot and timeline.",
    ));
    route.inertia("/how-to/formatting", "HowTo").with_head(head::guide(
        "Formatting",
        "How to preview and format a book in Wordmill: phone, e-reader and tablet previews, \
         body font, chapter headings, scene breaks, and the cover, title page and copyright.",
    ));
    route.inertia("/how-to/import-export", "HowTo").with_head(head::guide(
        "Import and export",
        "How to import a Word or ODT manuscript into Wordmill, and export EPUB, PDF, Word, ODT, \
         Markdown or plain text, including standard manuscript format for agents and editors.",
    ));
    route.inertia("/how-to/export-pdf", "HowTo").with_head(head::guide(
        "Export PDF",
        "How to export a reading copy or a print-ready PDF interior from Wordmill, with Letter, \
         A4 or trim sizes and right-hand chapter openings.",
    ));
    route.inertia("/how-to/audio", "HowTo").with_head(head::guide(
        "Audio",
        "How to turn a manuscript into a full-cast audiobook draft with Wordmill and ElevenLabs: \
         casting voices, checking speaker assignments and generating MP3s.",
    ));
    route.inertia("/how-to/versions", "HowTo").with_head(head::guide(
        "Versions and backup",
        "How to save named versions of a book in Wordmill, compare them with the current text, \
         restore a section or the whole book, and back up your work.",
    ));
    route.inertia("/how-to/reporting", "HowTo").with_head(head::guide(
        "Report a problem",
        "How to report a bug in Wordmill from the Help menu or this page, and what to include.",
    ));

    route.fallback(async || laravel::abort(404));
}
