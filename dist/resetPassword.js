"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var _a;
function resetPassword(token, newPassword) {
    return __awaiter(this, void 0, void 0, function* () {
        try {
            const response = yield fetch("http://localhost:3000/reset-password", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ token, newPassword }),
            });
            const data = yield response.json();
            const resetMessage = document.getElementById("resetMessage");
            if (resetMessage) {
                resetMessage.textContent = data.message;
            }
        }
        catch (error) {
            console.error("Erro ao redefinir senha:", error);
        }
    });
}
(_a = document.getElementById("resetForm")) === null || _a === void 0 ? void 0 : _a.addEventListener("submit", (e) => {
    e.preventDefault();
    const params = new URLSearchParams(window.location.search);
    const token = params.get("token");
    const newPasswordInput = document.getElementById("newPassword");
    const confirmPasswordInput = document.getElementById("confirmPassword");
    if (newPasswordInput && confirmPasswordInput) {
        if (newPasswordInput.value !== confirmPasswordInput.value) {
            const resetMessage = document.getElementById("resetMessage");
            if (resetMessage)
                resetMessage.textContent = "As senhas não coincidem!";
            return;
        }
        if (token) {
            resetPassword(token, newPasswordInput.value);
        }
    }
});
