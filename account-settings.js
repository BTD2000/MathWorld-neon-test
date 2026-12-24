(async function () {
  const status = document.getElementById("settingsStatus");
  const box = document.getElementById("settingsContent");
  const user = await getVerifiedUser();

  if (!user) {
    status.textContent = "Please log in to manage your settings.";
    return;
  }

  box.hidden = false;

  const usernameInput = document.getElementById("usernameInput");
  const usernameMessage = document.getElementById("usernameMessage");
  const passwordForm = document.getElementById("passwordForm");
  const passwordMessage = document.getElementById("passwordMessage");

  usernameInput.value = user.username || "";
  document.getElementById("currentEmail").textContent =
    user.email || "Email address unavailable";

  document.getElementById("usernameForm").addEventListener("submit", async event => {
    event.preventDefault();
    const name = usernameInput.value.trim();
    const button = event.currentTarget.querySelector("button[type='submit']");
    usernameMessage.textContent = "";

    if (!/^[A-Za-z0-9_]{3,30}$/.test(name)) {
      usernameMessage.textContent = "Use 3–30 letters, numbers, or underscores.";
      return;
    }

    if (name === user.username) {
      usernameMessage.textContent = "Your username is already up to date.";
      return;
    }

    button.disabled = true;
    button.textContent = "Saving…";

    try {
      const { data, error } = await db.from("profiles")
        .update({ username: name })
        .eq("id", user.id)
        .select("username");

      if (error) {
        usernameMessage.textContent = error.code === "23505"
          ? "That username is already taken."
          : error.message;
      } else if (!data?.length) {
        usernameMessage.textContent = "Could not update your username.";
      } else {
        user.username = name;
        usernameMessage.textContent = "Username updated successfully.";
      }
    } catch (error) {
      console.error("Username update failed:", error);
      usernameMessage.textContent = error.message || "Something went wrong.";
    } finally {
      button.disabled = false;
      button.textContent = "Save username";
    }
  });

  passwordForm.addEventListener("submit", async event => {
    event.preventDefault();
    passwordMessage.textContent = "";

    const currentPassword = document.getElementById("currentPassword").value;
    const newPassword = document.getElementById("newPassword").value;
    const confirmation = document.getElementById("confirmNewPassword").value;
    const button = passwordForm.querySelector("button[type='submit']");

    if (!currentPassword) {
      passwordMessage.textContent = "Enter your current password.";
      return;
    }
    if (newPassword.length < 8) {
      passwordMessage.textContent = "Your new password must be at least 8 characters.";
      return;
    }
    if (newPassword.length > 128) {
      passwordMessage.textContent = "Your new password must be 128 characters or fewer.";
      return;
    }
    if (newPassword !== confirmation) {
      passwordMessage.textContent = "The new passwords do not match.";
      return;
    }
    if (currentPassword === newPassword) {
      passwordMessage.textContent = "Choose a password different from your current one.";
      return;
    }

    button.disabled = true;
    button.textContent = "Updating…";

    try {
      const { error } = await db.auth.changePassword({
        currentPassword,
        newPassword,
        revokeOtherSessions: true
      });

      if (error) {
        passwordMessage.textContent = error.message || "Could not change your password.";
      } else {
        passwordForm.reset();
        passwordMessage.textContent =
          "Password changed successfully. Other active sessions have been signed out.";
      }
    } catch (error) {
      console.error("Password change failed:", error);
      passwordMessage.textContent = error.message || "Could not change your password.";
    } finally {
      button.disabled = false;
      button.textContent = "Update password";
    }
  });
})();