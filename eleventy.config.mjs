export default function (config) {
  config.addPassthroughCopy("src/assets");
  config.addPassthroughCopy({ "public/.well-known": ".well-known" });
  for (const file of ["sizes.min.css", "sand.min.css", "teal.min.css", "LICENSE"]) {
    config.addPassthroughCopy({ [`node_modules/open-props/${file}`]: `assets/open-props/${file}` });
  }
  config.addFilter("hostname", url => new URL(url).hostname);
  config.setNunjucksEnvironmentOptions({ autoescape: true });
  return { dir: { input: "src", output: "dist" }, templateFormats: ["njk"] };
}
