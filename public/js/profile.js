// ===============================
// NUMRO – PROFILE CREATE (FINAL)
// ===============================

async function submitProfile() {
  try {
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email")?.value.trim();
    const phone = document.getElementById("phone").value.trim();
    const dob = document.getElementById("dob").value;
    const tob = document.getElementById("tob")?.value;
    const place = document.getElementById("place")?.value.trim();

    if (!name || !dob || !phone) {
      alert("Please fill all required fields");
      return;
    }

    const data = {
      name,
      email,
      phone,   // ✅ WhatsApp number
      dob,
      tob,
      place
    };

    const res = await fetch("/api/numerology/profile", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data)
    });

    const result = await res.json();

    if (!result.success) {
      alert(result.message || "Failed to create profile");
      return;
    }

    // ✅ profile created successfully
    // now move to payment flow
    localStorage.setItem("numro_profile_id", result.profile._id);

    window.location.href = "payment.html";

  } catch (err) {
    console.error("PROFILE ERROR:", err);
    alert("Server error. Please try again.");
  }
}
