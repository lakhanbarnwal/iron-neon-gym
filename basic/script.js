const navbar = document.getElementById('navbar');
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');
const overlay = document.getElementById('overlay');
const mobileNavLinks = document.querySelectorAll('.mobile-nav-links a');

const bmiForm = document.getElementById('bmiForm');
const bmiResultBox = document.getElementById('bmiResultBox');
const bmiValue = document.getElementById('bmiValue');
const bmiMessage = document.getElementById('bmiMessage');

window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
});

function closeMenu() {
  hamburger.classList.remove('active');
  mobileMenu.classList.remove('show');
  overlay.style.display = 'none';
  document.body.style.overflow = 'unset';
}

hamburger.addEventListener('click', () => {
  const isOpen = hamburger.classList.toggle('active');
  mobileMenu.classList.toggle('show', isOpen);
  overlay.style.display = isOpen ? 'block' : 'none';
  document.body.style.overflow = isOpen ? 'hidden' : 'unset';
});

overlay.addEventListener('click', closeMenu);
mobileNavLinks.forEach((link) => link.addEventListener('click', closeMenu));

bmiForm.addEventListener('submit', (event) => {
  event.preventDefault();

  const weight = Number(document.getElementById('weight').value);
  const height = Number(document.getElementById('height').value);

  if (weight > 0 && height > 0) {
    const heightInMeters = height / 100;
    const value = (weight / (heightInMeters * heightInMeters)).toFixed(1);

    bmiValue.textContent = value;

    if (value < 18.5) {
      bmiMessage.textContent = 'Underweight - Time to bulk up!';
    } else if (value >= 18.5 && value < 24.9) {
      bmiMessage.textContent = 'Normal - You are in great shape!';
    } else if (value >= 25 && value < 29.9) {
      bmiMessage.textContent = 'Overweight - Let’s shred some fat!';
    } else {
      bmiMessage.textContent = 'Obese - Focus on your transformation now!';
    }

    bmiResultBox.style.display = 'block';
  } else {
    alert('Please enter valid values');
  }
});

const cursor = document.createElement('div');
cursor.className = 'custom-cursor';
document.body.appendChild(cursor);

window.addEventListener('mousemove', (event) => {
  cursor.style.left = event.pageX + 'px';
  cursor.style.top = event.pageY + 'px';
});
