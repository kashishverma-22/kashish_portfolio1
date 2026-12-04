const skills = [
  ["HTML5", "bi-filetype-html"], ["CSS3", "bi-filetype-css"], ["JavaScript", "bi-filetype-js"],
  ["Bootstrap 5", "bi-bootstrap"], ["Tailwind CSS", "bi-wind"], ["React JS", "bi-code-slash"],
  ["Git & GitHub", "bi-github"], ["Responsive Web Design", "bi-phone"]
];

const projects = [
  { name: "Food Delivery Website", desc: "A React-based food delivery interface built with reusable components and a responsive layout.", image: "assets/food-delivery.jpeg", tech: ["React JS", "HTML", "CSS"], live: "https://food-delivery-ten-flame.vercel.app/", github: "https://github.com/kashishverma-22/food-delivery" },
  { name: "Real Estate Website", desc: "An interactive property browsing interface created to practise React and frontend development.", image: "assets/real-estate.jpeg", tech: ["React JS", "HTML", "CSS"], live: "https://real-state-web.kashishvermav4.workers.dev/", github: "https://github.com/kashishverma-22" },
  { name: "Spotify Clone", desc: "A responsive music-inspired website focused on clean UI, CSS styling and JavaScript interactions.", image: "assets/spotify-clone.jpeg", tech: ["HTML", "CSS", "JavaScript"], live: "https://kashishverma-22.github.io/spotify_clone/", github: "https://github.com/kashishverma-22/spotify_clone" },
  { name: "Coffee Shop Website", desc: "A mobile-friendly coffee shop website built with Bootstrap components and custom styling.", image: "assets/coffee-shop.jpeg", tech: ["HTML", "CSS", "Bootstrap"], live: "https://kashishverma-22.github.io/coffeeProject/", github: "https://github.com/kashishverma-22/coffeeProject" },
  { name: "Calculator", desc: "A simple browser calculator created to practise JavaScript logic and responsive page styling.", image: "assets/calculator.jpeg", tech: ["HTML", "CSS", "JavaScript"], live: "https://kashishverma-22.github.io/calculator/", github: "https://github.com/kashishverma-22/calculator" },
  { name: "Lotus Project", desc: "A responsive website project built with HTML, CSS and JavaScript.", image: "assets/Lotus.jpeg", tech: ["HTML", "CSS", "JavaScript"], live: "https://kashishverma-22.github.io/LotusProject/", github: "https://github.com/kashishverma-22/LotusProject" }
];

document.getElementById("skillGrid").innerHTML = skills.map(([name, icon]) => `
  <div class="col-6 col-md-4 col-lg-3"><div class="skill-card">
    <span class="skill-icon"><i class="bi ${icon}"></i></span><strong>${name}</strong>
  </div></div>`).join("");

document.getElementById("projectGrid").innerHTML = projects.map(project => `
  <div class="col-md-6 col-lg-4">
    <article class="project-card">
      <div class="project-image"><img src="${project.image}" alt="${project.name}" loading="lazy"></div>
      <div class="project-body">
        <h3>${project.name}</h3><p>${project.desc}</p>
        <div class="tag-list">${project.tech.map(tag => `<span>${tag}</span>`).join("")}</div>
        <div class="project-actions">
          <a class="live-link" href="${project.live}" target="_blank" rel="noopener">Live Demo <i class="bi bi-arrow-up-right"></i></a>
          <a class="github-link" href="${project.github}" target="_blank" rel="noopener">GitHub <i class="bi bi-github"></i></a>
        </div>
      </div>
    </article>
  </div>`).join("");

document.getElementById("year").textContent = new Date().getFullYear();

// Close the mobile navigation after a section link is selected.
document.querySelectorAll(".navbar .nav-link").forEach(link => {
  link.addEventListener("click", () => {
    const menu = document.getElementById("mainNav");
    if (menu.classList.contains("show")) bootstrap.Collapse.getOrCreateInstance(menu).hide();
  });
});

// Reveal sections and cards as they enter the viewport.
document.documentElement.classList.add("js-motion");
const motionTargets = document.querySelectorAll("main > section, .soft-card, .skill-card, .project-card, .timeline-card, .learning-card, .service-card, .site-footer");
motionTargets.forEach((element, index) => {
  element.classList.add("reveal");
  if (element.matches(".skill-card, .project-card, .service-card")) {
    element.style.transitionDelay = `${(index % 4) * 70}ms`;
  }
});
if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  motionTargets.forEach(element => revealObserver.observe(element));
} else {
  motionTargets.forEach(element => element.classList.add("is-visible"));
}
