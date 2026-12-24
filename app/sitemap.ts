export default function sitemap() {
  return ["en", "fil"].map((locale) => ({
    url: "https://eduquestkids.com/" + locale,
  }));
}
