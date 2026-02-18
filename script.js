// Parallax scroll
window.addEventListener("scroll", () => {
  const parallax = document.querySelector(".parallax");
  parallax.style.transform = `translateY(${window.scrollY * 0.3}px)`;
});

// Form message
document.getElementById("festForm").addEventListener("submit", function(e){
  e.preventDefault();
  document.getElementById("msg").innerText =
    "🎉 You are successfully registered for ENTHUSIA 0.2!";
  this.reset();
});
