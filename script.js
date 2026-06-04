const stack = [
  {
    section: "Languages",
    items: ["C", "C++", "Java", "JavaScript", "TypeScript", "Rust"]
  },
  {
    section: "Frontend",
    items: ["HTML", "CSS", "React", "Next.js"]
  },
  {
    section: "Backend",
    items: ["Node.js", "Express.js", "REST APIs", "Authentication (JWT, OAuth)"]
  },
  {
    section: "Databases",
    items: ["MongoDB", "PostgreSQL or MySQL"]
  },
  {
    section: "CS Fundamentals",
    items: ["DSA", "OOP", "DBMS", "Operating Systems", "Computer Networks"]
  },
  {
    section: "Networking",
    items: ["TCP/IP", "DNS, HTTP/HTTPS", "Firewalls & Proxies", "Network Troubleshooting", "Subnetting Basics"]
  },
  {
    section: "DevOps / Cloud",
    items: ["Linux", "Git/GitHub", "Docker", "Kubernetes", "CI/CD", "Basic Cloud Concepts"]
  }
];

const alreadyDone = ["C", "Linux", "Git/GitHub", "HTML", "CSS", "JavaScript"];

const container = document.getElementById('checklist');

stack.forEach(({ section, items }) => {
  const sec = document.createElement('div');
  sec.className = 'section';

  const title = document.createElement('div');
  title.className = 'section-title';
  title.textContent = section;
  sec.appendChild(title);

  const itemsDiv = document.createElement('div');
  itemsDiv.className = 'items';

  items.forEach(name => {
    const key = 'stack::' + name;
    if (localStorage.getItem(key) === null && alreadyDone.includes(name)) {
      localStorage.setItem(key, 'true');
    }
    const saved = localStorage.getItem(key) === 'true';

    const row = document.createElement('div');
    row.className = 'item' + (saved ? ' done' : '');

    row.innerHTML = `
      <div class="box">
        <svg class="check-icon" viewBox="0 0 10 10" fill="none">
          <polyline points="1.5,5 4,7.5 8.5,2.5" stroke="#0d0d0d" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
      </div>
      <span class="item-name">${name}</span>
    `;

    row.addEventListener('click', () => {
      const isDone = row.classList.toggle('done');
      localStorage.setItem(key, isDone);
      updateProgress();
    });

    itemsDiv.appendChild(row);
  });

  sec.appendChild(itemsDiv);
  container.appendChild(sec);
});

function updateProgress() {
  const all = document.querySelectorAll('.item');
  const done = document.querySelectorAll('.item.done');
  const pct = all.length ? Math.round((done.length / all.length) * 100) : 0;
  document.getElementById('count-label').textContent = `${done.length} / ${all.length} completed`;
  document.getElementById('progress-bar').style.width = pct + '%';
  document.getElementById('progress-pct').textContent = pct + '%';
}

updateProgress();