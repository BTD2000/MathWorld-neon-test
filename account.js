/* Account overview: authenticated profile and solution statistics. */
(async function () {
  const status = document.getElementById("statusLine");
  const content = document.getElementById("accountContent");

  function showLoginLink(messageText) {
    const link = document.createElement("a");
    link.href = "login.html";
    link.textContent = "Log in";
    status.replaceChildren(document.createTextNode(messageText + " "), link, document.createTextNode(" to continue."));
  }

  try {
    if (typeof getVerifiedUser !== "function" || typeof db === "undefined") {
      throw new Error("The account service is not ready.");
    }

    const user = await getVerifiedUser();
    if (!user) {
      showLoginLink("Please log in");
      return;
    }

    document.getElementById("profileUsername").textContent = user.username || "MathWorld Member";
    document.getElementById("profileEmail").textContent = user.email || "";
    document.getElementById("profileInitial").textContent = (user.username || "?").charAt(0).toUpperCase();

    const role = user.role || "member";
    const badge = document.getElementById("profileRole");
    badge.textContent = role.charAt(0).toUpperCase() + role.slice(1);
    badge.className = "badge role-" + role;
    document.getElementById("adminPanelLink").hidden = !["admin", "host"].includes(role);

    const [all, pub] = await Promise.all([
      db.from("solutions").select("id", { count: "exact", head: true }).eq("user_id", user.id),
      db.from("solutions").select("id", { count: "exact", head: true }).eq("user_id", user.id).eq("is_public", true)
    ]);

    if (all.error || pub.error) {
      console.error("Could not load account solution statistics:", all.error || pub.error);
      status.textContent = "Your profile loaded, but solution statistics could not be loaded. Please reload the page.";
      content.hidden = false;
      return;
    }

    document.getElementById("solutionCount").textContent = all.count ?? 0;
    document.getElementById("publicSolutionCount").textContent = pub.count ?? 0;
    status.textContent = "";
    content.hidden = false;
  } catch (error) {
    console.error("Account page failed to load:", error);
    status.textContent = "Your account could not be loaded because of a temporary connection or session error. Please reload the page.";
  }
})();
