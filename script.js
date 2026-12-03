// Personalize estes dados antes de publicar.
const CONFIG = {
  whatsapp: "", // Ex.: "5586999999999" (código do país + DDD + número)
  instagram: "" // Ex.: "https://www.instagram.com/seuusuario/"
};

const whatsappLink = document.querySelector("#whatsapp-link");
const instagramLink = document.querySelector("#instagram-link");
if (CONFIG.whatsapp) whatsappLink.href = `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent("Olá, José! Gostaria de conversar sobre um orçamento.")}`;
else whatsappLink.addEventListener("click", e => { e.preventDefault(); alert("Adicione o número do WhatsApp no CONFIG do arquivo script.js."); });
if (CONFIG.instagram) instagramLink.href = CONFIG.instagram;
else instagramLink.addEventListener("click", e => { e.preventDefault(); alert("Adicione o link do Instagram no CONFIG do arquivo script.js."); });

document.querySelector("#year").textContent = new Date().getFullYear();
window.addEventListener("load", () => setTimeout(() => document.querySelector(".preloader").classList.add("done"), 350));

const menuToggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".main-nav");
menuToggle.addEventListener("click", () => {
  const opened = nav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", opened);
});
nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  nav.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
}));

const filters = document.querySelectorAll(".filter");
const items = [...document.querySelectorAll(".gallery-item")];
filters.forEach(button => button.addEventListener("click", () => {
  filters.forEach(filter => filter.classList.remove("active"));
  button.classList.add("active");
  const category = button.dataset.filter;
  items.forEach(item => item.classList.toggle("hidden", category !== "todos" && item.dataset.category !== category));
}));

const lightbox = document.querySelector(".lightbox");
const lightboxImg = lightbox.querySelector("img");
const caption = lightbox.querySelector("figcaption");
const count = lightbox.querySelector(".lightbox-count");
let visibleItems = [];
let current = 0;
function openLightbox(item) {
  visibleItems = items.filter(el => !el.classList.contains("hidden"));
  current = visibleItems.indexOf(item);
  showImage();
  lightbox.classList.add("open");
  lightbox.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}
function showImage() {
  const item = visibleItems[current];
  const img = item.querySelector("img");
  lightboxImg.src = img.src.replace(/w=\d+/, "w=1800");
  lightboxImg.alt = img.alt;
  caption.textContent = item.querySelector(".image-caption b").textContent;
  count.textContent = `${String(current + 1).padStart(2, "0")} / ${String(visibleItems.length).padStart(2, "0")}`;
}
function closeLightbox() {
  lightbox.classList.remove("open");
  lightbox.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}
items.forEach(item => item.addEventListener("click", () => openLightbox(item)));
lightbox.querySelector(".lightbox-close").addEventListener("click", closeLightbox);
lightbox.querySelector(".lightbox-prev").addEventListener("click", () => { current = (current - 1 + visibleItems.length) % visibleItems.length; showImage(); });
lightbox.querySelector(".lightbox-next").addEventListener("click", () => { current = (current + 1) % visibleItems.length; showImage(); });
lightbox.addEventListener("click", e => { if (e.target === lightbox) closeLightbox(); });
document.addEventListener("keydown", e => {
  if (!lightbox.classList.contains("open")) return;
  if (e.key === "Escape") closeLightbox();
  if (e.key === "ArrowLeft") lightbox.querySelector(".lightbox-prev").click();
  if (e.key === "ArrowRight") lightbox.querySelector(".lightbox-next").click();
});

const observer = new IntersectionObserver(entries => entries.forEach(entry => {
  if (entry.isIntersecting) { entry.target.classList.add("visible"); observer.unobserve(entry.target); }
}), { threshold: .12 });
document.querySelectorAll(".reveal").forEach(el => observer.observe(el));
