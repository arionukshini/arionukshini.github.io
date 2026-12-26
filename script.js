var initial1 = document.getElementById("initial1");
var initial2 = document.getElementById("initial2");

const rainbowColors = [
    '#ffa600', // Orange
    '#f8e538', // Yellow
    '#43833d', // Green
    '#3d83a9', // Blue
    '#2f92fa', // Light Blue
    '#b22eff', // Purple
    '#d23b83', // Magenta
    '#ff2e63', // Pink
    '#f51616'  // Red
];
var currentColorIndex = 4

function getRandomColor() {
    if (currentColorIndex >= 8) {
        currentColorIndex = 0
    } else {
        currentColorIndex = currentColorIndex + 1;
    }
    return rainbowColors[currentColorIndex];
}

function handleMouseOver() {
    var randomColor = getRandomColor();
    document.documentElement.style.setProperty('--acc', randomColor);
}

initial1.addEventListener('mouseover', handleMouseOver);
initial2.addEventListener('mouseover', handleMouseOver);

const projectSearch = document.getElementById("project-search");
const projectCards = Array.from(document.querySelectorAll(".projects-display .project"));
const projectFilters = Array.from(document.querySelectorAll(".project-filter"));
const projectCount = document.getElementById("project-count");
const projectEmpty = document.getElementById("project-empty");
const moreProjects = document.querySelector(".more-projects");

function updateVisibleProjects() {
    const query = projectSearch.value.trim().toLocaleLowerCase();
    const activeFilter = projectFilters.find(
        (button) => button.getAttribute("aria-pressed") === "true"
    )?.dataset.filter ?? "all";
    const isDefaultView = query === "" && activeFilter === "all";
    let visibleCount = 0;

    projectCards.forEach((card) => {
        const matchesStatus = activeFilter === "all" || card.dataset.status === activeFilter;
        const matchesSearch = card.textContent.toLocaleLowerCase().includes(query);
        const isVisible = matchesStatus && matchesSearch;
        card.hidden = !isVisible;
        if (isVisible) visibleCount += 1;
    });

    const moreProjectsMatch = projectCards.some(
        (card) => card.dataset.featured === "false" && !card.hidden
    );
    if (moreProjects) moreProjects.open = !isDefaultView && moreProjectsMatch;

    if (isDefaultView) {
        const featuredCount = projectCards.filter((card) => card.dataset.featured === "true").length;
        projectCount.textContent = `Showing ${featuredCount} featured projects; ${projectCards.length - featuredCount} more below`;
    } else {
        projectCount.textContent = `Showing ${visibleCount} matching project${visibleCount === 1 ? "" : "s"}`;
    }
    projectEmpty.hidden = visibleCount !== 0;
}

if (projectSearch && projectCount && projectEmpty) {
    projectSearch.addEventListener("input", updateVisibleProjects);
    projectFilters.forEach((button) => {
        button.addEventListener("click", () => {
            projectFilters.forEach((filter) => {
                filter.setAttribute("aria-pressed", String(filter === button));
            });
            updateVisibleProjects();
        });
    });
    updateVisibleProjects();
}

