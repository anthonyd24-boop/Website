const tabs = document.querySelectorAll(".tab");
const panels = document.querySelectorAll(".panel");

tabs.forEach(tab => {
  tab.addEventListener("click", () => {
    const target = tab.dataset.target;

    tabs.forEach(t => t.classList.remove("active"));
    tab.classList.add("active");

    panels.forEach(p => {
      p.classList.toggle("active", p.id === target);
    });
  });
});

document.getElementById("year").textContent = new Date().getFullYear();
