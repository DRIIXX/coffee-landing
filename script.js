const io = new IntersectionObserver(
  (entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add("reveal--visible");
        io.unobserve(e.target);
      }
    });
  },
  { threshold: 0.12 }
);
document.querySelectorAll(".reveal").forEach((el) => io.observe(el));
const form = document.getElementById("reserve");
if (form) {
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(form).entries());
    alert(
      `Бронь отправлена:\nИмя: ${data.name}\nТел: ${data.phone}\nДата: ${
        data.date
      } ${data.time || ""}`
    );
    form.reset();
  });
}
