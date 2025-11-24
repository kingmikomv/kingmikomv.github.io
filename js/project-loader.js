fetch("../projects/projects.json")
  .then(res => res.json())
  .then(projects => {
    const container = document.getElementById("projects-container");
    container.innerHTML = "";

    projects.forEach(p => {
      container.innerHTML += `
        <article class="rounded-2xl overflow-hidden glass" data-aos="flip-left">
          <img src="../${p.image}" class="w-full h-44 object-cover"/>
          <div class="p-4">
            <h4 class="font-semibold">${p.title}</h4>
            <p class="text-gray-300 text-sm">${p.description}</p>
            <a href="${p.link}" class="text-cyan-300 mt-2 inline-block text-sm">Visit →</a>
          </div>
        </article>
      `;
    });
  })
  .catch(err => console.error("Project load error:", err));
