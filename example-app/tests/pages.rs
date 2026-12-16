use laravel::testing::prelude::*;

#[laravel::test]
async fn the_home_page_renders(app: Application) {
    app.get("/").await.assert_inertia().component("Home");
}

#[laravel::test]
async fn the_home_page_has_search_and_social_metadata(app: Application) {
    app.get("/")
        .await
        .assert_head()
        .title("Wordmill — a desktop app for writing novels")
        .meta("og:site_name", "Wordmill")
        .has("canonical")
        .has("og:image")
        .has("description")
        .schema("SoftwareApplication")
        .missing("robots");
}

#[laravel::test]
async fn the_scrivener_comparison_page_renders(app: Application) {
    app.get("/scrivener-alternative")
        .await
        .assert_inertia()
        .component("ScrivenerAlternative");
}

#[laravel::test]
async fn how_to_guides_have_their_own_descriptions(app: Application) {
    app.get("/how-to/export-pdf")
        .await
        .assert_head()
        .title("Export PDF · Wordmill")
        .meta(
            "description",
            "How to export a reading copy or a print-ready PDF interior from Wordmill, with Letter, \
             A4 or trim sizes and right-hand chapter openings.",
        );
}

#[laravel::test]
async fn the_features_page_renders(app: Application) {
    app.get("/features").await.assert_inertia().component("Features");
}

#[laravel::test]
async fn the_features_page_has_its_own_title(app: Application) {
    app.get("/features").await.assert_head().title("Features · Wordmill");
}
