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
        .missing("robots");
}

#[laravel::test]
async fn the_features_page_renders(app: Application) {
    app.get("/features").await.assert_inertia().component("Features");
}

#[laravel::test]
async fn the_features_page_has_its_own_title(app: Application) {
    app.get("/features").await.assert_head().title("Features · Wordmill");
}
