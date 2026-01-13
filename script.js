// Küçük bir interaktif özellik ekleyelim: Bölümleri daralt/aç
document.querySelectorAll("h3").forEach(title => {
  title.addEventListener("click", () => {
    const section = title.parentElement;
    section.classList.toggle("collapsed");
    const content = [...section.children].slice(1);
    content.forEach(el => el.style.display = section.classList.contains("collapsed") ? "none" : "");
  });
});
document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll("section").forEach(section => {
    section.classList.remove("open");
  });

  document.querySelectorAll("section h3").forEach(title => {
    title.addEventListener("click", () => {
      const section = title.parentElement;
      section.classList.toggle("open");
    });
  });
});
