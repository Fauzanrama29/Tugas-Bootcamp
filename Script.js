const form = document.getElementById("projectForm");
const projectList = document.getElementById("projectList");

let projects = JSON.parse(localStorage.getItem("projects")) || [];
let editIndex = null;

function renderProjects() {
    if (!projectList) return;

    projectList.innerHTML = "";
    projects.forEach((proj, index) => {
        const card = `
      <div class="card" onclick="goToDetail(${index})">
        <img src="${proj.image}" alt="Project">
        <h3>${proj.name}</h3>
        <p>${(proj.description || "").substring(0, 50)}...</p>
        <div class="icons">
          <span>📅 ${proj.startDate} - ${proj.endDate}</span>
          <span>⚡ ${proj.technologies || "No Tech"}</span>
        </div>
        <div class="card-actions">
          <button onclick="event.stopPropagation();editProject(${index})" class="edit">Edit</button>
          <button onclick="event.stopPropagation();deleteProject(${index})" class="delete">Delete</button>
        </div>
      </div>
    `;
        projectList.insertAdjacentHTML("beforeend", card);
    });
}

form.addEventListener("submit", function (e) {
    e.preventDefault();

    const name = document.getElementById("projectName").value;
    const start = document.getElementById("startDate").value;
    const end = document.getElementById("endDate").value;
    const desc = document.getElementById("description").value;

    const techs = Array.from(document.querySelectorAll(".tech-options input:checked"))
        .map((input) => input.value)
        .join(", ");

    const imageInput = document.getElementById("imageInput");

    if (imageInput.files && imageInput.files[0]) {
        const reader = new FileReader();
        reader.onload = function (e) {
            const imageURL = e.target.result;
            saveOrUpdateProject(name, start, end, desc, techs, imageURL);
        };
        reader.readAsDataURL(imageInput.files[0]);
    } else {
        saveOrUpdateProject(name, start, end, desc, techs, "");
    }
});

function saveOrUpdateProject(name, start, end, desc, techs, imageURL) {
    const newProject = {
        name,
        startDate: start,
        endDate: end,
        description: desc,
        technologies: techs,
        image: imageURL
    };

    if (editIndex === null) {
        projects.push(newProject);
    } else {
        projects[editIndex] = newProject;
        editIndex = null;
        form.querySelector("button[type='submit']").textContent = "Submit";
    }

    localStorage.setItem("projects", JSON.stringify(projects));
    renderProjects();
    form.reset();
}

function deleteProject(index) {
    projects.splice(index, 1);
    localStorage.setItem("projects", JSON.stringify(projects));
    renderProjects();
}

function editProject(index) {
    const proj = projects[index];
    document.getElementById("projectName").value = proj.name;
    document.getElementById("startDate").value = proj.startDate;
    document.getElementById("endDate").value = proj.endDate;
    document.getElementById("description").value = proj.description;

    document.querySelectorAll(".tech-options input").forEach(input => {
        input.checked = proj.technologies.includes(input.value);
    });

    editIndex = index;
    form.querySelector("button[type='submit']").textContent = "Update Project";
}

function goToDetail(index) {
    window.location.href = `detail.html?id=${index}`;
}

renderProjects();
