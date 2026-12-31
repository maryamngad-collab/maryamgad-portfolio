// Draft layouts are only built for the private preview (PREVIEW=1).
export default {
  eleventyComputed: {
    permalink: (data) => (data.env.preview ? "/drafts/work-grouped/" : false),
  },
};
