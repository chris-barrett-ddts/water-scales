export default function (eleventyConfig) {
  eleventyConfig.addPassthroughCopy({
    "node_modules/govuk-frontend/dist/govuk/assets": "assets"
  });

  return {
    dir: {
      input: "src",
      output: "_site"
    }
  };
}