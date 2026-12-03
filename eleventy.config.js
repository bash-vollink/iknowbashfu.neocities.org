export default function(eleventyConfig) {
    eleventyConfig.setLayoutsDirectory("_layouts");

    eleventyConfig.addPassthroughCopy("assets");
}
