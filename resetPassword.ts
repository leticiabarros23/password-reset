async function resetPassword(token: string, newPassword: string): Promise<void> {
  try {
    const response = await fetch("http://localhost:3000/reset-password", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ token, newPassword }),
    });

    const data = await response.json();
    const resetMessage = document.getElementById("resetMessage");
    if (resetMessage) {
      resetMessage.textContent = data.message;
    }
  } catch (error) {
    console.error("Erro ao redefinir senha:", error);
  }
}

document.getElementById("resetForm")?.addEventListener("submit", (e) => {
  e.preventDefault();
  const params = new URLSearchParams(window.location.search);
  const token = params.get("token");

  const newPasswordInput = document.getElementById("newPassword") as HTMLInputElement;
  const confirmPasswordInput = document.getElementById("confirmPassword") as HTMLInputElement;

  if (newPasswordInput && confirmPasswordInput) {
    if (newPasswordInput.value !== confirmPasswordInput.value) {
      const resetMessage = document.getElementById("resetMessage");
      if (resetMessage) resetMessage.textContent = "As senhas não coincidem!";
      return;
    }
    if (token) {
      resetPassword(token, newPasswordInput.value);
    }
  }
});
