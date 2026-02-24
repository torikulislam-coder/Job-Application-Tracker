const jobs = [
  {
    id: 1,
    company: "Mobile First Corp",
    position: "React Native Developer",
    location: "Remote",
    type: "Full-time",
    salary: "$130,000 - $175,000",
    description: "Build cross-platform mobile applications using React Native.",
    status: "all"
  },
  {
    id: 2,
    company: "WebFlow Agency",
    position: "Web Designer & Developer",
    location: "Los Angeles, CA",
    type: "Part-time",
    salary: "$80,000 - $120,000",
    description: "Create stunning web experiences for high-profile clients.",
    status: "all"
  },
  {
    id: 3,
    company: "DataViz Solutions",
    position: "Data Visualization Specialist",
    location: "Boston, MA",
    type: "Full-time",
    salary: "$125,000 - $165,000",
    description: "Transform complex data into compelling visualizations.",
    status: "all"
  },
  {
    id: 4,
    company: "CloudFirst Inc",
    position: "Backend Developer",
    location: "Seattle, WA",
    type: "Full-time",
    salary: "$140,000 - $190,000",
    description: "Maintain scalable backend systems using Python and AWS.",
    status: "all"
  },
  {
    id: 5,
    company: "Innovation Labs",
    position: "UI/UX Engineer",
    location: "Austin, TX",
    type: "Full-time",
    salary: "$100,000 - $150,000",
    description: "Create functional and beautiful user interfaces.",
    status: "all"
  },
  {
    id: 6,
    company: "MegaCorp Solutions",
    position: "JavaScript Developer",
    location: "New York, NY",
    type: "Full-time",
    salary: "$130,000 - $170,000",
    description: "Develop enterprise applications with modern frameworks.",
    status: "all"
  },
  {
    id: 7,
    company: "StartupXYZ",
    position: "Full Stack Engineer",
    location: "Remote",
    type: "Full-time",
    salary: "$120,000 - $160,000",
    description: "Join our fast-growing startup and build modern platforms.",
    status: "all"
  },
  {
    id: 8,
    company: "TechCorp Industries",
    position: "Senior Frontend Developer",
    location: "San Francisco, CA",
    type: "Full-time",
    salary: "$130,000 - $175,000",
    description: "Build scalable web apps using React and TypeScript.",
    status: "all"
  }
];

let currentTab = "all";

const container = document.getElementById("jobs-container");
const total = document.getElementById("total-count");
const interview = document.getElementById("interview-count");
const rejected = document.getElementById("rejected-count");
const tabCount = document.getElementById("tab-count");

function updateCounts() {
  total.textContent = jobs.length;
  interview.textContent = jobs.filter(j => j.status === "interview").length;
  rejected.textContent = jobs.filter(j => j.status === "rejected").length;
  tabCount.textContent = filterJobs().length + " jobs";
}

function filterJobs() {
  if (currentTab === "all") return jobs;
  return jobs.filter(job => job.status === currentTab);
}

function render() {
  container.innerHTML = "";
  const filtered = filterJobs();

  if (filtered.length === 0) {
    container.innerHTML = `
      <div class="no-jobs">
        <h3>No jobs available</h3>
        <p>Check back soon for new job opportunities</p>
      </div>
    `;
    return;
  }

  filtered.forEach(job => {
    const div = document.createElement("div");
    div.className = "job-card";

    let statusHTML = "";
    if (job.status !== "all") {
      statusHTML = `<div class="status ${job.status}">${job.status.toUpperCase()}</div>`;
    }

    div.innerHTML = `
      <div class="company">${job.company}</div>
      <div class="position">${job.position}</div>
      <div class="meta">${job.location} • ${job.type} • ${job.salary}</div>
      ${statusHTML}
      <div class="description">${job.description}</div>
      <div class="actions">
        <button class="interview-btn" data-id="${job.id}">Interview</button>
        <button class="rejected-btn" data-id="${job.id}">Rejected</button>
        <button class="delete-btn" data-id="${job.id}">Delete</button>
      </div>
    `;
    container.appendChild(div);
  });
}

document.addEventListener("click", e => {
  const id = parseInt(e.target.dataset.id);

  if (e.target.classList.contains("interview-btn")) {
    const job = jobs.find(j => j.id === id);
    job.status = job.status === "interview" ? "all" : "interview";
  }

  if (e.target.classList.contains("rejected-btn")) {
    const job = jobs.find(j => j.id === id);
    job.status = job.status === "rejected" ? "all" : "rejected";
  }

  if (e.target.classList.contains("delete-btn")) {
    const index = jobs.findIndex(j => j.id === id);
    jobs.splice(index, 1);
  }

  render();
  updateCounts();
});

document.querySelectorAll(".tab").forEach(tab => {
  tab.addEventListener("click", function () {
    document.querySelectorAll(".tab").forEach(t => t.classList.remove("active"));
    this.classList.add("active");
    currentTab = this.dataset.tab;
    render();
    updateCounts();
  });
});

render();
updateCounts();