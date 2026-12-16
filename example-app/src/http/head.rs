use laravel::head::schema::Thing;
use laravel::head::{Head, OgImage};
use serde_json::json;

const SITE: &str = "https://wordmill.app";
const RELEASES: &str = "https://github.com/rakmaster/wordmill/releases";

pub fn home() -> Head {
    Head::new()
        .exact_title("Wordmill — a desktop app for writing novels")
        .og_image(
            OgImage::new("/images/wordmill-splash.jpg")
                .alt("A knight on a donkey facing a windmill, in watercolor")
                .size(1024, 1024),
        )
        .schema(application())
}

pub fn features() -> Head {
    Head::new().title("Features").description(
        "A closer look at Wordmill: outline and manuscript editing, ebook layout preview, \
         Word and ODT import, EPUB, PDF and manuscript export, front matter, character \
         and world notes, offline spelling and grammar checking, and audiobook drafts.",
    )
}

pub fn scrivener_alternative() -> Head {
    Head::new()
        .exact_title("Wordmill vs. Scrivener: a free Scrivener alternative for Mac, Windows and Linux")
        .description(
            "How Wordmill compares with Scrivener for writing a novel: outlining, ebook preview, \
             offline grammar checking, export and price. Free, and it runs on Linux.",
        )
}

pub fn guides() -> Head {
    Head::new().title("How-to guides").description(
        "Step-by-step guides for Wordmill: writing and organizing a manuscript, formatting \
         the book, importing and exporting, print PDFs, audiobook drafts, versions and backups.",
    )
}

pub fn guide(title: &str, description: &str) -> Head {
    Head::new().title(title).description(description)
}

fn application() -> Thing {
    Thing::new("SoftwareApplication")
        .set("name", "Wordmill")
        .set("url", SITE)
        .set(
            "description",
            "A desktop app for writing novels: outline, manuscript, characters and an ebook \
             preview in one window, with offline spelling and grammar checking.",
        )
        .set("applicationCategory", "BusinessApplication")
        .set("applicationSubCategory", "Novel-writing software")
        .set("operatingSystem", "macOS 11 or later, Windows, Linux")
        .set("downloadUrl", RELEASES)
        .set("image", format!("{SITE}/images/wordmill-splash.jpg"))
        .set(
            "offers",
            json!({ "@type": "Offer", "price": "0", "priceCurrency": "USD" }),
        )
}
