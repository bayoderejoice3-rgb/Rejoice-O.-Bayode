const toggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");
if (toggle && nav) {
  toggle.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
  });
  nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
    nav.classList.remove("open");
    toggle.setAttribute("aria-expanded", "false");
    toggle.setAttribute("aria-label", "Open navigation");
  }));
}
const year = document.getElementById("year");
if (year) year.textContent = new Date().getFullYear();
// Open an individual interactive concept preview from every portfolio card.
document.querySelectorAll(".project-grid .project").forEach((card,index)=>{card.setAttribute("role","link");card.setAttribute("tabindex","0");card.setAttribute("aria-label","Open website concept preview "+(index+1));card.style.cursor="pointer";const open=()=>{window.location.href="preview.html?project="+(index+1)};card.addEventListener("click",open);card.addEventListener("keydown",event=>{if(event.key==="Enter"||event.key===" "){event.preventDefault();open()}});});
