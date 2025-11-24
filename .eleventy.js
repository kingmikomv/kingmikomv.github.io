module.exports = function(eleventyConfig) {
  // Copy folder statis dan file html apa adanya
  eleventyConfig.addPassthroughCopy("js");
  eleventyConfig.addPassthroughCopy("projects");
  eleventyConfig.addPassthroughCopy("blog");
  eleventyConfig.addPassthroughCopy("ar.png");
  eleventyConfig.addPassthroughCopy("script.js");

  // tambahkan ini ⬇
  eleventyConfig.addPassthroughCopy("post.html");
  eleventyConfig.addPassthroughCopy("apost.html");

  return {
    dir: {
      input: ".",      
      output: "_site"
    }
  };
};
