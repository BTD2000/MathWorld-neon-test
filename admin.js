/* =====================================================
   FILE: admin.js
   PURPOSE: Manage the MathWorld administration dashboard.
   ===================================================== */

(async function initAdminPage() {
  try {
    // Verify the current user
    const user = await getVerifiedUser();

    // Allow only admins and hosts.
    if (!user || !["admin", "host"].includes(user.role)) {
      window.location.replace("index.html");
      return;
    }

    // Reveal the dashboard only after access has been verified.
    const adminContent = document.getElementById("adminContent");
    adminContent.hidden = false;
    adminContent.style.display = "";

  } catch (error) {
    console.error("Admin access error:", error);
    window.location.replace("index.html");
  }
})();