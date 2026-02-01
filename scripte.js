document.addEventListener('DOMContentLoaded', function() {
// Preloader
const preloader = document.querySelector('.preloader');
setTimeout(() => {
preloader.classList.add('fade-out');
setTimeout(() => {
preloader.style.display = 'none';
}, 500);
}, 1500);

// Destination Slideshow
const slides = document.querySelectorAll('.destination-slide');
let currentSlide = 0;

function changeSlide() {
slides[currentSlide].classList.remove('active');
currentSlide = (currentSlide + 1) % slides.length;
slides[currentSlide].classList.add('active');
}

setInterval(changeSlide, 5000);

// Mobile menu toggle
const mobileMenuBtn = document.getElementById('mobile-menu-btn');
const mobileNav = document.getElementById('mobile-nav');
const overlayMobile = document.getElementById('overlay-mobile');

mobileMenuBtn.addEventListener('click', function() {
mobileNav.classList.add('active');
overlayMobile.classList.add('active');
document.body.style.overflow = 'hidden';
});

overlayMobile.addEventListener('click', function() {
mobileNav.classList.remove('active');
overlayMobile.classList.remove('active');
document.body.style.overflow = '';
});

// Scroll effect for navbar
window.addEventListener('scroll', function() {
const navbar = document.querySelector('.navbar');
if (window.scrollY > 50) {
navbar.classList.add('scrolled');
} else {
navbar.classList.remove('scrolled');
}
});

// GSAP Animations
gsap.from('.logo', {duration: 1, y: -50, opacity: 0, delay: 0.5});
gsap.from('.nav-links li', {duration: 1, y: -50, opacity: 0, stagger: 0.1, delay: 0.7});
gsap.from('.header-content h1', {duration: 1, y: 50, opacity: 0, delay: 1});
gsap.from('.header-content p', {duration: 1, y: 50, opacity: 0, delay: 1.2});
gsap.from('.search-container', {duration: 1, y: 50, opacity: 0, delay: 1.4});

// Scroll down button
document.querySelector('.scroll-down').addEventListener('click', function() {
window.scrollTo({
top: window.innerHeight,
behavior: 'smooth'
});
});

// Search tabs
const tabs = document.querySelectorAll('.search-tab');
tabs.forEach(tab => {
tab.addEventListener('click', function() {
tabs.forEach(t => t.classList.remove('active'));
this.classList.add('active');
});
});
});

document.querySelectorAll('.hotel-card').forEach(card => {
card.addEventListener('mouseenter', function() {
const img = this.querySelector('img');
gsap.to(img, {
scale: 1.1,
duration: 0.8
});

const title = this.querySelector('h4');
gsap.to(title, {
color: '#b8860b',
duration: 0.3
});
});

card.addEventListener('mouseleave', function() {
const img = this.querySelector('img');
gsap.to(img, {
scale: 1,
duration: 0.8
});

const title = this.querySelector('h4');
gsap.to(title, {
color: '#333',
duration: 0.3
});
});
});

document.querySelectorAll('a').forEach(link => {
const arrow = link.querySelector('span');

link.addEventListener('mouseenter', function() {
gsap.to(arrow, {
x: 5,
duration: 0.3
});
});

link.addEventListener('mouseleave', function() {
gsap.to(arrow, {
x: 0,
duration: 0.3
});
});
});

document.addEventListener('DOMContentLoaded', function() {
// Navigation Functionality
const navDots = document.querySelectorAll('.nav-dot');
const allIslands = document.querySelectorAll('.hotel-island');

// Set initial positions
positionIslands('main');

navDots.forEach(dot => {
dot.addEventListener('click', function() {
const islandType = this.getAttribute('data-island');

// Update active dot
navDots.forEach(d => d.style.background = 'rgba(255,126,71,0.3)');
this.style.background = '#ff7e47';

// Update islands
positionIslands(islandType);
updateActiveIsland(islandType);
});
});

function positionIslands(activeIsland) {
// Reset all islands first
gsap.to('.hotel-island', {
width: '300px',
height: '300px',
duration: 0
});

// Position islands based on active island
switch(activeIsland) {
case 'main':
gsap.to('.hotel-island[data-island="main"]', {
left: '50%',
top: '50%',
width: '600px',
height: '600px',
duration: 1.2,
ease: "power2.inOut"
});

gsap.to('.hotel-island[data-island="ocean"]', {
left: '15%',
top: '20%',
duration: 1.2,
ease: "power2.inOut"
});

gsap.to('.hotel-island[data-island="cloud"]', {
left: '75%',
top: '70%',
duration: 1.2,
ease: "power2.inOut"
});

gsap.to('.hotel-island[data-island="jungle"]', {
left: '80%',
top: '25%',
duration: 1.2,
ease: "power2.inOut"
});

gsap.to('.hotel-island[data-island="desert"]', {
left: '20%',
top: '75%',
duration: 1.2,
ease: "power2.inOut"
});
break;

case 'ocean':
gsap.to('.hotel-island[data-island="ocean"]', {
left: '50%',
top: '50%',
width: '600px',
height: '600px',
duration: 1.2,
ease: "power2.inOut"
});

gsap.to('.hotel-island[data-island="main"]', {
left: '20%',
top: '70%',
duration: 1.2,
ease: "power2.inOut"
});

gsap.to('.hotel-island[data-island="cloud"]', {
left: '80%',
top: '20%',
duration: 1.2,
ease: "power2.inOut"
});

gsap.to('.hotel-island[data-island="jungle"]', {
left: '70%',
top: '75%',
duration: 1.2,
ease: "power2.inOut"
});

gsap.to('.hotel-island[data-island="desert"]', {
left: '30%',
top: '20%',
duration: 1.2,
ease: "power2.inOut"
});
break;

case 'cloud':
gsap.to('.hotel-island[data-island="cloud"]', {
left: '50%',
top: '50%',
width: '600px',
height: '600px',
duration: 1.2,
ease: "power2.inOut"
});

gsap.to('.hotel-island[data-island="main"]', {
left: '20%',
top: '20%',
duration: 1.2,
ease: "power2.inOut"
});

gsap.to('.hotel-island[data-island="ocean"]', {
left: '80%',
top: '70%',
duration: 1.2,
ease: "power2.inOut"
});

gsap.to('.hotel-island[data-island="jungle"]', {
left: '30%',
top: '75%',
duration: 1.2,
ease: "power2.inOut"
});

gsap.to('.hotel-island[data-island="desert"]', {
left: '70%',
top: '20%',
duration: 1.2,
ease: "power2.inOut"
});
break;

case 'jungle':
gsap.to('.hotel-island[data-island="jungle"]', {
left: '50%',
top: '50%',
width: '600px',
height: '600px',
duration: 1.2,
ease: "power2.inOut"
});

gsap.to('.hotel-island[data-island="main"]', {
left: '20%',
top: '70%',
duration: 1.2,
ease: "power2.inOut"
});

gsap.to('.hotel-island[data-island="ocean"]', {
left: '80%',
top: '20%',
duration: 1.2,
ease: "power2.inOut"
});

gsap.to('.hotel-island[data-island="cloud"]', {
left: '30%',
top: '20%',
duration: 1.2,
ease: "power2.inOut"
});

gsap.to('.hotel-island[data-island="desert"]', {
left: '70%',
top: '70%',
duration: 1.2,
ease: "power2.inOut"
});
break;

case 'desert':
gsap.to('.hotel-island[data-island="desert"]', {
left: '50%',
top: '50%',
width: '600px',
height: '600px',
duration: 1.2,
ease: "power2.inOut"
});

gsap.to('.hotel-island[data-island="main"]', {
left: '20%',
top: '20%',
duration: 1.2,
ease: "power2.inOut"
});

gsap.to('.hotel-island[data-island="ocean"]', {
left: '80%',
top: '70%',
duration: 1.2,
ease: "power2.inOut"
});

gsap.to('.hotel-island[data-island="cloud"]', {
left: '30%',
top: '70%',
duration: 1.2,
ease: "power2.inOut"
});

gsap.to('.hotel-island[data-island="jungle"]', {
left: '70%',
top: '20%',
duration: 1.2,
ease: "power2.inOut"
});
break;
}
}

function updateActiveIsland(activeIsland) {
// Update content visibility and scale
allIslands.forEach(island => {
const content = island.querySelector('.hotel-content');
if (island.getAttribute('data-island') === activeIsland) {
gsap.to(content, {
opacity: 1,
scale: 1,
duration: 0.8,
ease: "power2.out"
});
island.style.zIndex = "3";
island.style.boxShadow = "0 40px 80px rgba(0,0,0,0.3)";
} else {
gsap.to(content, {
opacity: 0.7,
scale: 0.9,
duration: 0.5,
ease: "power2.in"
});
island.style.zIndex = island.getAttribute('data-island') === 'main' ? "2" : "1";
island.style.boxShadow = "0 20px 50px rgba(0,0,0,0.2)";
}
});
}

// Auto-rotation
let rotationInterval;
function startAutoRotation() {
clearInterval(rotationInterval);
rotationInterval = setInterval(() => {
const activeDot = document.querySelector('.nav-dot.active');
const nextDot = activeDot.nextElementSibling || document.querySelector('.nav-dot:first-child');
nextDot.click();
}, 5000);
}

// Start auto-rotation
startAutoRotation();

// Pause on hover
const container = document.querySelector('.islands-container');
container.addEventListener('mouseenter', () => clearInterval(rotationInterval));
container.addEventListener('mouseleave', startAutoRotation);

// Hover effects
allIslands.forEach(island => {
island.addEventListener('mouseenter', function() {
const currentIsland = document.querySelector('.nav-dot.active').getAttribute('data-island');
if (this.getAttribute('data-island') !== currentIsland) {
gsap.to(this, {
scale: 1.1,
duration: 0.3
});
}
});

island.addEventListener('mouseleave', function() {
const currentIsland = document.querySelector('.nav-dot.active').getAttribute('data-island');
if (this.getAttribute('data-island') !== currentIsland) {
gsap.to(this, {
scale: 1,
duration: 0.3
});
}
});

// Click to navigate
island.addEventListener('click', function() {
const islandType = this.getAttribute('data-island');
document.querySelector(`.nav-dot[data-island="${islandType}"]`).click();
});
});
});
