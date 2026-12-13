
function showNav(){
    links = document.getElementById("nav-bar-list")
    links.classList.toggle("open")
}

const desktop = window.matchMedia("(min-width: 900px)")
desktop.addEventListener("change", function () {
    document.getElementById("nav-bar-list").classList.remove("open")
})