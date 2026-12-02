use laravel::head::{Head, OgImage};
use laravel::prelude::*;

pub fn routes(route: &mut Router) {
    route.inertia("/", "Home").with_head(
        Head::new()
            .exact_title("Wordmill — a desktop app for writing novels")
            .og_image(
                OgImage::new("/images/wordmill-splash.jpg")
                    .alt("A knight on a donkey facing a windmill, in watercolor")
                    .size(1024, 1024),
            ),
    );

    route.inertia("/features", "Features").with_head(
        Head::new()
            .title("Features")
            .description(
                "A closer look at Wordmill: outline and manuscript editing, ebook layout preview, \
                 front matter, character and world notes, spellcheck and audiobook drafts.",
            ),
    );

    route.fallback(async || laravel::abort(404));
}
