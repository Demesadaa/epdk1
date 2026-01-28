const rows = Array.from(document.querySelectorAll("#reportData tr"));
const filter = document.getElementById("statusFilter");
const search = document.getElementById("nameSearch");
const refreshBtn = document.getElementById("refreshBtn");
const lastUpdated = document.getElementById("lastUpdated");
const auditDate = document.getElementById("auditDate");

const formatTimestamp = (date) =>
    date.toLocaleString(undefined, {
        year: "numeric",
        month: "short",
        day: "numeric",
        hour: "2-digit",
        minute: "2-digit",
    });

const applyFilters = () => {
    const status = filter.value;
    const query = search.value.trim().toLowerCase();

    rows.forEach((row) => {
        const name = row.dataset.name.toLowerCase();
        const ip = row.children[2].textContent.toLowerCase();
        const matchesQuery = name.includes(query) || ip.includes(query);
        const matchesStatus =
            status === "all" || row.classList.contains(`status-${status}`);

        row.style.display = matchesQuery && matchesStatus ? "" : "none";
    });
};

const setReportTimestamp = () => {
    const now = new Date();
    lastUpdated.textContent = `Last updated: ${formatTimestamp(now)}`;
    auditDate.textContent = formatTimestamp(now);
};

document.addEventListener("DOMContentLoaded", () => {
    setReportTimestamp();
    applyFilters();
});

filter.addEventListener("change", applyFilters);
search.addEventListener("input", applyFilters);

refreshBtn.addEventListener("click", () => {
    refreshBtn.disabled = true;
    refreshBtn.textContent = "Refreshing...";

    setTimeout(() => {
        setReportTimestamp();
        refreshBtn.disabled = false;
        refreshBtn.textContent = "Refresh report";
    }, 800);
});
