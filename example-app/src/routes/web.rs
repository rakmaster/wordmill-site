use laravel::prelude::*;

use crate::http::head;

pub fn routes(route: &mut Router) {
    route.inertia("/", "Home").with_head(head::home());
    route.inertia("/features", "Features").with_head(head::features());

    route.inertia("/how-to", "HowTo").with_head(laravel::head::Head::new().title("How-to guides"));
    route.inertia("/how-to/writing", "HowTo").with_head(laravel::head::Head::new().title("Writing"));
    route.inertia("/how-to/formatting", "HowTo").with_head(laravel::head::Head::new().title("Formatting"));
    route.inertia("/how-to/import-export", "HowTo").with_head(laravel::head::Head::new().title("Import and export"));
    route.inertia("/how-to/export-pdf", "HowTo").with_head(laravel::head::Head::new().title("Export PDF"));
    route.inertia("/how-to/audio", "HowTo").with_head(laravel::head::Head::new().title("Audio"));
    route.inertia("/how-to/versions", "HowTo").with_head(laravel::head::Head::new().title("Versions and backup"));
    route.inertia("/how-to/reporting", "HowTo").with_head(laravel::head::Head::new().title("Report a problem"));

    route.fallback(async || laravel::abort(404));
}
