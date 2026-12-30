// Draft case studies are not built, so the public site only shows finished ones.
export default {
  eleventyComputed: {
    permalink: (data) => (data.draft ? false : data.permalink),
  },
};
