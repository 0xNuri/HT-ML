const toggleBtn = document.getElementById("sidebar-toggle");
const sideBar = document.querySelector(".sidebar");
toggleBtn.addEventListener("click", () => {
    sideBar.classList.toggle("collapsed");
})