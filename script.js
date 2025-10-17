/* ========== Texts & typing effect ========== */
const messages = [
  "Olá, meu nome é Luiz",
  "Sou desenvolvedor full stack",
  "Hello, my name is Luiz",
  "I am a full stack developer",
];

const typingElement = document.getElementById("typing-text");
let messageIndex = 0,
  charIndex = 0,
  isDeleting = false;

function typeEffect() {
  // safety if element missing
  if (!typingElement) return;

  const currentMessage = messages[messageIndex];

  if (isDeleting) {
    typingElement.textContent = currentMessage.substring(0, charIndex - 1);
    charIndex--;
  } else {
    typingElement.textContent = currentMessage.substring(0, charIndex + 1);
    charIndex++;
  }

  let typingSpeed = isDeleting ? 60 : 100;

  if (!isDeleting && charIndex === currentMessage.length) {
    typingSpeed = 1500;
    isDeleting = true;
  } else if (isDeleting && charIndex === 0) {
    isDeleting = false;
    messageIndex = (messageIndex + 1) % messages.length;
    typingSpeed = 300;
  }

  setTimeout(typeEffect, typingSpeed);
}

/* ========== Language switch ========== */
function setLanguage(lang) {
  const aboutTitle = document.getElementById("career-title");
  const careerLead = document.getElementById("career-lead");
  const overviewTitle = document.getElementById("overview-title");
  const careerText = document.getElementById("career-text");
  const heroIntro = document.getElementById("intro-small");
  const heroSub = document.getElementById("hero-sub");

  if (lang === "pt") {
    heroIntro.textContent = "Meu nome é";
    heroSub.textContent = "Desenvolvedor Full Stack | Entusiasta de Tecnologia";
    aboutTitle.textContent = "Carreira";
    careerLead.textContent = "Desenvolvedor Full Stack & Tech Lead";
    overviewTitle.textContent = "Visão Geral da Carreira";
    careerText.innerHTML =
      "Desenvolvedor Full Stack com experiência em construir, arquitetar e manter aplicações web modernas. Atualmente focado em criar produtos de alta qualidade e escalar sistemas.";
    // adjust typing messages to PT first
    messages[0] = "Olá, meu nome é Luiz";
    messages[1] = "Sou desenvolvedor full stack";
  } else {
    heroIntro.textContent = "My name is";
    heroSub.textContent = "Full Stack Developer | Tech Enthusiast";
    aboutTitle.textContent = "Career";
    careerLead.textContent = "Full Stack Developer & Tech Lead";
    overviewTitle.textContent = "Career Overview";
    careerText.innerHTML =
      "Full Stack Developer with experience in building, architecting and maintaining modern web applications. Currently focused on learning and shipping high-quality products.";
    messages[2] = "Hello, my name is Luiz";
    messages[3] = "I am a full stack developer";
  }
}

/* detect browser language (run before typing so texts adapt) */
const userLang = navigator.language || navigator.userLanguage;
if (userLang && userLang.startsWith("en")) {
  setLanguage("en");
} else {
  setLanguage("pt");
}

/* start typing effect after small delay so DOM updates */
setTimeout(typeEffect, 600);


/* ========== Scroll reveal (IntersectionObserver) ========== */
const revealElements = document.querySelectorAll(".reveal");
const obsOptions = { root: null, rootMargin: "0px", threshold: 0.12 };

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("show");
    }
  });
}, obsOptions);

revealElements.forEach((el) => revealObserver.observe(el));

/* ========== Smooth nav scroll (nice to have) ========== */
document.querySelectorAll('.nav-right a').forEach(link=>{
  link.addEventListener('click', (e)=>{
    e.preventDefault();
    document.querySelectorAll('.nav-right a').forEach(a=>a.classList.remove('active'));
    link.classList.add('active');
    const href = link.getAttribute('href');
    const target = document.querySelector(href);
    if(target) target.scrollIntoView({behavior:'smooth', block:'start'});
  })
});

/* ========== small polish: highlight social icons linking (optional) ========== */
/* You can set real URLs here */
document.getElementById('github').href = '#';
document.getElementById('linkedin').href = '#';
document.getElementById('whatsapp').href = '#';
document.getElementById('download-cv').href = '#';
document.getElementById('linkedin-btn').href = '#';
document.getElementById('card-github').href = '#';
document.getElementById('card-linkedin').href = '#';
document.getElementById('card-yt').href = '#';
