// main.js или новый файл auth.js

document.addEventListener("DOMContentLoaded", () => {
    const btnAdmin = document.getElementById("btn_for_admin");
    if (!btnAdmin) return;

    const adminPanel = document.getElementById("admin-panel");

    btnAdmin.addEventListener("click", () => {
        const text = btnAdmin.textContent.trim();

        if (text === "Войти") {
            // показываем форму входа
            if (adminPanel) {
                adminPanel.style.display = "block";
                // можно добавить класс .show если используете css
                // adminPanel.classList.add("show");
            }
        } 
        else if (text === "Выйти") {
            // выход
            window.location.href = "/logout";
        }
    });
});