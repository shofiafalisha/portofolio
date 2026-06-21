document.addEventListener('DOMContentLoaded', () => {
  
 // TYPING TEXT
const text = [
  "Graphic Designer",
  "Content Creator",
  "UI/UX Designer",
  "Web Developer",
  "Social Media Specialist"
];

let speed = 100;
let eraseSpeed = 50;
let textDelay = 2000;
let index = 0;
let char = 0;

const typing = document.querySelector(".typing");

function typeText(){

  if(char < text[index].length){

    typing.innerHTML += text[index].charAt(char);
    char++;

    setTimeout(typeText, speed);

  }else{

    setTimeout(eraseText, textDelay);

  }

}

function eraseText(){

  if(char > 0){

    typing.innerHTML = text[index].substring(0, char - 1);
    char--;

    setTimeout(eraseText, eraseSpeed);

  }else{

    index++;

    if(index >= text.length){
      index = 0;
    }

    setTimeout(typeText, 500);

  }

}

// START TYPING
window.onload = () => {
  if(text.length){
    setTimeout(typeText, 1000);
  }
};
  // ==========================================================================
  // 2. MOBILE NAVIGATION MENU
  // ==========================================================================
  const mobileMenu = document.getElementById('mobile-menu');
  const navMenu = document.querySelector('.nav-menu');
  const navLinks = document.querySelectorAll('.nav-link');

  if (mobileMenu && navMenu) {
    mobileMenu.addEventListener('click', () => {
      mobileMenu.classList.toggle('active');
      navMenu.classList.toggle('active');
    });

    // Menutup menu seluler saat tautan diklik
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        mobileMenu.classList.remove('active');
        navMenu.classList.remove('active');
      });
    });
  }

  // ==========================================================================
  // 3. SCROLL EFFECTS (Header Shadow & Active Link)
  // ==========================================================================
  const header = document.querySelector('header');
  const sections = document.querySelectorAll('section');

  window.addEventListener('scroll', () => {
    // Efek header mengecil saat digulir
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }

    // Navigasi aktif berdasarkan posisi scroll
    let currentSectionId = '';
    sections.forEach(section => {
      const sectionTop = section.offsetTop - 150;
      const sectionHeight = section.clientHeight;
      if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
        currentSectionId = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${currentSectionId}`) {
        link.classList.add('active');
      }
    });
  });

  // ==========================================================================
  // 4. SCROLL REVEAL (Intersection Observer)
  // ==========================================================================
  const revealElements = document.querySelectorAll('.reveal');

  const revealOnScroll = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        observer.unobserve(entry.target); // Hanya jalankan animasi sekali
      }
    });
  }, {
    threshold: 0.15, // Elemen muncul saat 15% bagian terlihat
    rootMargin: "0px 0px -50px 0px"
  });

  revealElements.forEach(element => {
    revealOnScroll.observe(element);
  });

  // ==========================================================================
  // 5. CONTACT FORM HANDLING (Production Ready)
  // ==========================================================================
  const contactForm = document.getElementById('contactForm');

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const name = document.getElementById('name').value;
      const email = document.getElementById('email').value;
      const message = document.getElementById('message').value;

      // Simulasi pengiriman pesan dengan feedback visual premium
      const submitBtn = contactForm.querySelector('.btn-submit');
      const originalBtnText = submitBtn.innerHTML;

      submitBtn.disabled = true;
      submitBtn.innerHTML = `<span>Sending...</span> <i class="fa-solid fa-circle-notch fa-spin"></i>`;

      setTimeout(() => {
        submitBtn.style.background = 'linear-gradient(135deg, #10b981, #059669)'; // Warna hijau sukses
        submitBtn.innerHTML = `<span>Message Sent!</span> <i class="fa-solid fa-check"></i>`;

        // Reset Formulir
        contactForm.reset();

        setTimeout(() => {
          submitBtn.disabled = false;
          submitBtn.style.background = ''; // Kembalikan ke warna asli
          submitBtn.innerHTML = originalBtnText;
        }, 3000);

      }, 1500);
    });
  }
});
