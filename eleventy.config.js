export default function (eleventyConfig) {
  eleventyConfig.addPassthroughCopy("src/css");
  eleventyConfig.addPassthroughCopy("src/assets");

  // Case studies: every Markdown file in src/work, sorted by `order`.
  eleventyConfig.addCollection("work", (api) =>
    api.getFilteredByGlob("src/work/*.{md,njk}").filter(i => !i.data.draft).sort((a, b) => (a.data.order ?? 99) - (b.data.order ?? 99))
  );

  return {
    dir: { input: "src", output: "_site", includes: "_includes", data: "_data" },
    markdownTemplateEngine: "njk",
    htmlTemplateEngine: "njk",
  };
}
