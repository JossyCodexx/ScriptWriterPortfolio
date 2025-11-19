// Hero image slider
const slides = document.querySelectorAll('.hero-slides img');
let currentSlide = 0;
function showNextSlide() {
  slides[currentSlide].classList.remove('active');
  currentSlide = (currentSlide + 1) % slides.length;
  slides[currentSlide].classList.add('active');
}
setInterval(showNextSlide, 3000);

// Optional: login form handling
const loginForm = document.getElementById('loginForm');
loginForm.addEventListener('submit', function(e) {
  e.preventDefault();
  const email = document.getElementById('email').value;
  const password = document.getElementById('password').value;

  // Placeholder login validation
  if(email && password){
    alert(`Welcome back, ${email}!`);
    loginForm.reset();
    // redirect to dashboard or post page
    window.location.href = "post.html";
  } else {
    alert("Please fill in both fields.");
  }
});
