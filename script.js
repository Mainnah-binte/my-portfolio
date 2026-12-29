console.log("Successful");

const menuButton = document.querySelector(".menu");
const navMenu = document.querySelector("#nav-menu");
menuButton.addEventListener("click", function () {
    navMenu.classList.toggle("open");
});

const navLinks = document.querySelectorAll("#nav-menu a");
navLinks.forEach(function(link) {
    link.addEventListener("click", function() {
        navMenu.classList.remove("open");
    });
});

const projects = [
    {
        title: "My Portfolio",
        description: "A personal portfolio website.",
        tags: ["HTML", "CSS", "JavaScript"],
        link: "#"
    },
    {
        title: "WeGuard",
        description: "An Android application project developed to support personal safety through trusted connections, location sharing, journey monitoring, and emergency assistance.",
        tags: ["Android", "Kotlin", "Firebase"],
        link: "#"
    },
    {
        title: "MediBuddy",
        description: "A web-based Database Management System (DBMS) designed to streamline the process of ordering medicines, managing inventory, and tracking customer details.",
        tags: ["HTML", "CSS", "PHP", "MySQL"],
        link: "#"
    }
];

function renderProjects() {
    const container = document.querySelector("#project-container");

    container.innerHTML = "";

    projects.forEach(function(project) {
        const card = `
            <article>
                <h3>${project.title}</h3>
                <p>${project.description}</p>
                <p>Tags: ${project.tags.join(", ")}</p>
                <a href="${project.link}">View Project</a>
            </article>
        `;
        container.innerHTML += card;
    });
}
renderProjects();

function renderProjects(filter = "All") {
    const container = document.querySelector("#project-container");

    container.innerHTML = "";

    const filteredProjects = filter === "All" ? projects : projects.filter(project => project.tags.includes(filter));

    filteredProjects.forEach(function(project) {
        const card = `
            <article>
                <h3>${project.title}</h3>
                <p>${project.description}</p>
                <p>Tags: ${project.tags.join(", ")}</p>
                <a href="${project.link}">View Project</a>
            </article>
        `;
        container.innerHTML += card;
    });
}
renderProjects();

const filterButtons = document.querySelectorAll(".filter-btn");

filterButtons.forEach(function(button) {
    button.addEventListener("click", function() {
        const filter = button.dataset.filter;
        renderProjects(filter);
        filterButtons.forEach(function(btn) {
            btn.classList.remove("active");
        });
        button.classList.add("active");
    });
});
