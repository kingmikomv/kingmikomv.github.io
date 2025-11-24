document.addEventListener("DOMContentLoaded", () => {
  const wrap = document.getElementById("blog-container");
  if (!wrap) return;

  // List file markdown
  const posts = [
    "cara-vpn-l2tp",
    "optimasi-hotspot"
  ];

  posts.forEach(slug => {
    fetch(`_post/${slug}.md`)
      .then(res => res.text())
      .then(md => {
        const fm = extractFrontMatter(md);

        // Ambil isi tanpa frontmatter
        const content = md.replace(/---[\s\S]*?---/, "").trim();

        // Ambil 1 paragraf pertama
        const preview = content.split("\n")[0].substring(0, 150);

        // Fallback thumbnail
        const image = fm.image || "https://images.unsplash.com/photo-1519389950473-47ba0277781c?q=80&w=800";

        wrap.innerHTML += `
          <article data-aos="fade-up" class="rounded-2xl overflow-hidden glass">
            <img src="${image}" class="w-full h-44 object-cover"/>

            <div class="p-4">
              <h3 class="font-semibold mb-2">${fm.title}</h3>
              <p class="text-sm text-gray-300 mb-1">${fm.date}</p>
              <p class="text-sm text-gray-300 mb-3">${preview}...</p>

              <a class="text-cyan-300 text-sm" href="post.html?slug=${slug}">Read more →</a>
            </div>
          </article>
        `;
      });
  });
});

// Parse Front Matter (YAML)
function extractFrontMatter(md) {
  const raw = md.match(/---([\s\S]*?)---/);
  const meta = {};

  if (raw) {
    raw[1].trim().split("\n").forEach(line => {
      const [key, ...rest] = line.split(":");
      meta[key.trim()] = rest.join(":").trim();
    });
  }

  return meta;
}
