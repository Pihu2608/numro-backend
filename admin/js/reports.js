const API = "/api/admin";
const token = localStorage.getItem("numro_admin_token");

if (!token) location.href = "login.html";

async function loadReports() {
  try {
    const search = document.getElementById("search").value || "";

    const res = await fetch(`${API}/paid-reports?search=${search}`, {
      headers: { Authorization: "Bearer " + token }
    });

    const data = await res.json();
    const table = document.getElementById("table");

    if (!data.success) {
      table.innerHTML = "<tr><td>❌ Unauthorized</td></tr>";
      return;
    }

    let html = `
      <tr>
        <th>Order ID</th>
        <th>Name</th>
        <th>Amount</th>
        <th>Status</th>
        <th>Access</th>
        <th>Lock</th>
        <th>Actions</th>
      </tr>`;

    if (data.reports.length === 0) {
      html += "<tr><td colspan='7'>No paid reports found</td></tr>";
    }

    data.reports.forEach(r => {
      html += `
      <tr>
        <td>${r.orderId || "-"}</td>
        <td>${r.profileId?.name || "N/A"}</td>
        <td>₹${r.amount || 0}</td>
        <td>${r.status}</td>
        <td>${r.accessCount || 0}</td>
        <td>${r.isLocked ? "🔒 Locked" : "🟢 Active"}</td>
        <td>
          <button onclick="viewReport('${r._id}')">View</button>
          <button onclick="downloadPDF('${r._id}')">PDF</button>
          <button onclick="lockReport('${r._id}')">Lock</button>
          <button onclick="unlockReport('${r._id}')">Unlock</button>
          <button onclick="resetAccess('${r._id}')">Reset</button>
        </td>
      </tr>`;
    });

    table.innerHTML = html;

  } catch (err) {
    console.error(err);
    document.getElementById("table").innerHTML =
      "<tr><td>❌ Error loading reports</td></tr>";
  }
}

function viewReport(id) {
  window.location.href = "report-view.html?id=" + id;
}

function downloadPDF(id) {
  window.open(`/api/admin/paid-reports/${id}/pdf`, "_blank");
}

async function lockReport(id) {
  if (!confirm("Lock this report?")) return;
  await fetch(`/api/admin/paid-reports/${id}/lock`, {
    method: "PATCH",
    headers: { Authorization: "Bearer " + token }
  });
  loadReports();
}

async function unlockReport(id) {
  if (!confirm("Unlock this report?")) return;
  await fetch(`/api/admin/paid-reports/${id}/unlock`, {
    method: "PATCH",
    headers: { Authorization: "Bearer " + token }
  });
  loadReports();
}

async function resetAccess(id) {
  if (!confirm("Reset access count?")) return;
  await fetch(`/api/admin/paid-reports/${id}/reset`, {
    method: "PATCH",
    headers: { Authorization: "Bearer " + token }
  });
  loadReports();
}

// 🚀 auto load
loadReports();
