const form = document.getElementById("projectForm");
const projectList = document.getElementById("projectList");

let projects = JSON.parse(localStorage.getItem("projects")) || [];
let editIndex = null; // untuk tahu sedang edit project keberapa

// 🔹 Render project ke halaman
function renderProjects() {
    projectList.innerHTML = "";
    projects.forEach((proj, index) => {
        const card = `
      <div class="card">
        <img src="${proj.image}" alt="Project">
        <h3>${proj.name}</h3>
        <p>${proj.desc}</p>
        <div class="icons">
          <span>📅 ${proj.start} - ${proj.end}</span>
          <span>⚡ ${proj.techs || "No Tech"}</span>
        </div>
        <div class="card-actions">
          <button onclick="editProject(${index})" class="edit">Edit</button>
          <button onclick="deleteProject(${index})" class="delete">Delete</button>
        </div>
      </div>
    `;
        projectList.insertAdjacentHTML("beforeend", card);
    });
}

// 🔹 Tambah / Update Project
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
    let imageURL = "https://via.placeholder.com/400x200";
    if (imageInput.files && imageInput.files[0]) {
        imageURL = URL.createObjectURL(imageInput.files[0]);
    }

    const newProject = { name, start, end, desc, techs, image: imageURL };

    if (editIndex === null) {
        // ➕ Tambah baru
        projects.push(newProject);
    } else {
        // ✏️ Update project lama
        projects[editIndex] = newProject;
        editIndex = null; // reset ke mode tambah
        form.querySelector("button[type='submit']").textContent = "Submit";
    }

    localStorage.setItem("projects", JSON.stringify(projects));
    renderProjects();
    form.reset();
});

// 🔹 Hapus project
function deleteProject(index) {
    projects.splice(index, 1);
    localStorage.setItem("projects", JSON.stringify(projects));
    renderProjects();
}

// 🔹 Edit project
function editProject(index) {
    const proj = projects[index];
    document.getElementById("projectName").value = proj.name;
    document.getElementById("startDate").value = proj.start;
    document.getElementById("endDate").value = proj.end;
    document.getElementById("description").value = proj.desc;

    // centang ulang teknologi
    document.querySelectorAll(".tech-options input").forEach(input => {
        input.checked = proj.techs.includes(input.value);
    });

    // catat index project yang sedang diedit
    editIndex = index;
    form.querySelector("button[type='submit']").textContent = "Update Project";
}

// 🔹 Render saat load awal
renderProjects();
