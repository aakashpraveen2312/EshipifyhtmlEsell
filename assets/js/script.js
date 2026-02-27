/* =========================================================
   PROFILE DROPDOWN
========================================================= */

const avatar = document.querySelector(".user-avatar");
const panel = document.getElementById("profilePanel");

if (avatar) {
  avatar.addEventListener("click", () => {
    panel.classList.toggle("open");
  });
}

document.addEventListener("click", (e) => {
  if (!panel.contains(e.target) && !avatar.contains(e.target)) {
    panel.classList.remove("open");
  }
});


/* =========================================================
   SIDEBAR COLLAPSE
========================================================= */

const toggleBtn = document.getElementById("sidebarToggle");
const sidebar = document.getElementById("sidebar");
const content = document.getElementById("content");
const topbar = document.querySelector(".topbar");

if (toggleBtn) {
  toggleBtn.addEventListener("click", () => {
    sidebar.classList.toggle("collapsed");
    content.classList.toggle("sidebar-collapsed");
    topbar.classList.toggle("sidebar-collapsed");
  });
}


/* =========================================================
   CUSTOMER SEARCH
========================================================= */

document.addEventListener("input", function (e) {
  if (e.target.id === "customerSearch") {

      let filter = e.target.value.toLowerCase();
      let rows = document.querySelectorAll(".customer-table tbody tr");

      rows.forEach(row => {
          let text = row.innerText.toLowerCase();
          row.style.display = text.includes(filter) ? "" : "none";
      });

  }
});


/* =========================================================
   NEW SEGMENT PAGE LOGIC
========================================================= */
  
function initNewSegmentPage() {

    const saveBtn = document.getElementById("saveSegment");
    const addFilterBtn = document.getElementById("addFilter");

    // If these IDs don’t exist, this is NOT the new-segment page
    if (!saveBtn || !addFilterBtn) return;

    // ADD FILTER BUTTON LOGIC
    addFilterBtn.addEventListener("click", () => {

        let type = document.getElementById("filterType").value;
        let cond = document.getElementById("filterCondition").value;
        let val = document.getElementById("filterValue").value;

        if ((cond === "contains" || cond === "not_contains") && val.trim() === "") {
            alert("Enter a value for this filter.");
            return;
        }

        let box = document.createElement("div");
        box.className = "active-filter";

        box.innerHTML = `
            <span class="badge bg-light text-dark">${type.toUpperCase()}</span>
            <span class="badge bg-info text-dark">${cond.replace("_"," ").toUpperCase()}</span>
            ${val ? `<span class="badge bg-secondary">${val}</span>` : ""}
            <i class="bi bi-x-lg remove-filter"></i>
        `;

        document.getElementById("filtersList").appendChild(box);

        // REMOVE FILTER
        box.querySelector(".remove-filter").addEventListener("click", () => {
            box.remove();
        });

    });

    // SAVE & REDIRECT
    saveBtn.addEventListener("click", () => {
        window.location.href = "dashboard.html?page=segments";
    });
}


/* =========================================================
   PAGE LOADER (HTML LOAD + POST-INIT)
========================================================= */

/* PAGE LOADER */
const params = new URLSearchParams(window.location.search);
const page = params.get("page");

if (page) {
  fetch(`${page}.html`)
    .then(res => res.text())
    .then(html => {
        content.innerHTML = html;

        // wait for HTML to load, then init
        setTimeout(() => {
            console.log("Calling init after load...");
            initNewSegmentPage();
        }, 50);
    })
    .catch(err => console.error(err));
}
