async function sendForgotPasswordRequest(email: string): Promise<void> {
  try {
    const response = await fetch("http://localhost:3000/forgot-password", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email }),
    });

    const data = await response.json();
    const messageElement = document.getElementById("message");
    if (messageElement) {
      messageElement.textContent = data.message;
    }
  } catch (error) {
    console.error("Erro ao enviar solicitação:", error);
  }
}

document.getElementById("forgotForm")?.addEventListener("submit", (e) => {
  e.preventDefault();
  const emailInput = document.getElementById("email") as HTMLInputElement;
  if (emailInput) {
    sendForgotPasswordRequest(emailInput.value);
  }
});
