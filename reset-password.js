/* Complete a Neon Managed Better Auth password reset. */
(async function () {
  const form = document.getElementById("resetPasswordForm");
  const message = document.getElementById("resetMessage");
  const loginLink = document.getElementById("resetLoginLink");
  const params = new URLSearchParams(window.location.search);
  const token = params.get("token");

  function showMessage(text, isError = false) {
    message.textContent = text;
    message.classList.toggle("error", Boolean(isError));
  }

  if (params.has("complete")) {
    showMessage("Your password has been updated. You can now log in.");
    loginLink.hidden = false;
    return;
  }

  if (params.has("error") || !token) {
    showMessage("This password reset link is invalid or has expired. Request a new one from the login page.", true);
    loginLink.hidden = false;
    return;
  }

  form.hidden = false;
  showMessage("Enter and confirm your new password.");

  form.addEventListener("submit", async event => {
    event.preventDefault();
    const password = document.getElementById("newPassword").value;
    const confirmation = document.getElementById("confirmPassword").value;
    const submit = form.querySelector("button[type='submit']");

    if (password.length < 8 || password.length > 128) {
      showMessage("Your password must be between 8 and 128 characters.", true);
      return;
    }
    if (password !== confirmation) {
      showMessage("The passwords do not match.", true);
      return;
    }

    submit.disabled = true;
    try {
      const { error } = await db.auth.resetPassword({ token, newPassword: password });
      if (error) throw error;

      form.hidden = true;
      showMessage("Your password has been updated. You can now log in.");
      loginLink.hidden = false;
      window.history.replaceState({}, document.title, "reset-password.html?complete=1");
    } catch (error) {
      console.error("Password reset failed:", error);
      showMessage("We could not reset your password. The link may have expired; request a new one and try again.", true);
    } finally {
      submit.disabled = false;
    }
  });
})();
