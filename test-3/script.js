const toggleBtn = document.getElementById("sidebar-toggle");
const sideBar = document.querySelector(".sidebar");
const navLinks = document.querySelectorAll(".nav-list .nav-item")
toggleBtn.addEventListener("click", () => {
    sideBar.classList.toggle("collapsed");
})

navLinks.forEach((link) => {
    link.addEventListener("click", (event) =>{
        event.preventDefault();

        navLinks.forEach((item) => 
        item.classList.remove("active"));
        link.classList.add("active")
    })
});