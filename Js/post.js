// ===== Hero Image Animation =====
const slides = document.querySelectorAll('.hero-slides img');
let currentSlide = 0;

function showNextSlide() {
  slides[currentSlide].classList.remove('active');
  currentSlide = (currentSlide + 1) % slides.length;
  slides[currentSlide].classList.add('active');
}

setInterval(showNextSlide, 3000);

// ===== Add New Script Dynamically =====
const newScriptForm = document.getElementById('newScriptForm');
const scriptsGrid = document.getElementById('scriptsGrid');

newScriptForm.addEventListener('submit', function(e) {
  e.preventDefault();

  const title = document.getElementById('scriptTitle').value;
  const excerpt = document.getElementById('scriptExcerpt').value;

  // Create new script card
  const card = document.createElement('div');
  card.classList.add('script-card');
  card.innerHTML = `
    <h3>${title}</h3>
    <p>${excerpt}</p>
    <a href="#" class="read-more">Read More</a>
  `;

  scriptsGrid.appendChild(card);

  // Clear form fields
  newScriptForm.reset();
});
