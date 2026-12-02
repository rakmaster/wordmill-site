use laravel::prelude::*;

use crate::http::head;

pub fn routes(route: &mut Router) {
    route.inertia("/", "Home").with_head(head::home());
    route.inertia("/features", "Features").with_head(head::features());

    route.fallback(async || laravel::abort(404));
}
