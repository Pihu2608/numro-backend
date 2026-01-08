// ===============================
// NUMRO – SECURE CUSTOMER REPORT
// ===============================

const params = new URLSearchParams(window.location.search);
const orderId = params.get("orderId");
const token = params.get("token");

const msg = document.getElementById("msg");

if (!orderId || !token) {
  msg.innerHTML = "❌ Invalid or broken link";
  msg.style.color = "red";
}

async function unlockReport() {
  const dob = document.getElementById("dob").value;
  if (!dob) {
    msg.innerHTML = "⚠️ Please select your Date of Birth";
    msg.style.color = "orange";
    return;
  }

  msg.innerHTML = "⏳ Verifying... please wait";
  msg.style.color = "#555";

  try {
    const res = await fetch(
      `/api/customer/secure-report?orderId=${orderId}&dob=${dob}&token=${token}`
    );

    if (!res.ok) {
      const data = await res.json();
      msg.innerHTML = "❌ " + (data.message || "Access denied");
      msg.style.color = "red";
      return;
    }

    const blob = await res.blob();
    const fileURL = URL.createObjectURL(blob);

    // 🔥 Auto-open PDF
    window.open(fileURL, "_blank");

    msg.innerHTML = "✅ Report unlocked successfully";
    msg.style.color = "green";

  } catch (err) {
    console.error(err);
    msg.innerHTML = "❌ Server error. Please try again later.";
    msg.style.color = "red";
  }
}
