export default function (eleventyConfig) {
  eleventyConfig.addPassthroughCopy({
    "node_modules/govuk-frontend/dist/govuk/govuk-frontend.min.css": "stylesheets/govuk-frontend.min.css",
    "node_modules/govuk-frontend/dist/govuk/govuk-frontend.min.js": "javascripts/govuk-frontend.min.js",
    "node_modules/govuk-frontend/dist/govuk/assets": "assets"
  });

  return {
    dir: {
      input: "src",
      output: "_site"
    }
  };
}