export default function sitemap() {
  return ["en", "fil"].map((locale) => ({
    url: "https://eduquest-kids-weld.vercel.app/" + locale,
  }));
}
