use laravel::head::{Head, OgImage};

pub fn home() -> Head {
    Head::new()
        .exact_title("Wordmill — a desktop app for writing novels")
        .og_image(
            OgImage::new("/images/wordmill-splash.jpg")
                .alt("A knight on a donkey facing a windmill, in watercolor")
                .size(1024, 1024),
        )
}

pub fn features() -> Head {
    Head::new().title("Features").description(
        "A closer look at Wordmill: outline and manuscript editing, ebook layout preview, \
         Word and ODT import, EPUB, PDF and manuscript export, front matter, character \
         and world notes, offline spelling and grammar checking, and audiobook drafts.",
    )
}
