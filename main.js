// Configuration globale
let characterVisible = true;
let mouseX = 0;
let mouseY = 0;

// Preloader
window.addEventListener("load", function () {
  const preloader = document.querySelector(".preloader");

  // Animation de chargement avec GSAP
  const loadingSequence = gsap.timeline();

  loadingSequence
    .to(".loader-code", {
      duration: 3,
      text: "CHARGEMENT DU DESIGN SYSTEM...",
      ease: "power2.inOut",
    })
    .to(".loader-code", {
      duration: 4,
      text: "INITIALISATION DES COMPOSANTS 3D...",
      ease: "power2.inOut",
    })
    .to(".loader-code", {
      duration: 3,
      text: "SYSTÈME UX PRÊT",
      ease: "power2.out",
      onComplete: function () {
        // Animation de sortie du preloader
        gsap.to(preloader, {
          duration: 0.8,
          opacity: 0,
          ease: "power2.out",
          onComplete: function () {
            preloader.style.display = "none";
            // Initialiser les animations après le chargement
            initAnimations();
          },
        });
      },
    });

  // Animation du texte de chargement
  gsap.to(".loading-text", {
    duration: 8,
    text: "Expérience immersive chargée avec succès",
    ease: "none",
  });
});

// Initialisation des animations
function initAnimations() {
  // Initialiser le fond animé
  initAnimatedBackground();

  // Initialiser le personnage 3D
  init3DCharacter();

  // Hero animations
  gsap.from(".hero svg", {
    y: -200,
    opacity: 0,
    duration: 3.5,
    delay: 2.4,
    ease: "power4.out",
  });
  // Animation du texte dynamique dans la hero section
  const dynamicText = document.querySelector(".dynamic-text");
  const qualities = [
    "Designer d'Expériences",
    "Architecte UI/UX",
    "Développeur Front-end",
    "Spécialiste Animations",
    "Expert en Performance",
    "Innovateur Digital",
  ];

  let currentIndex = 0;

  function changeQuality() {
    gsap.to(dynamicText, {
      duration: 0.5,
      opacity: 0,
      y: -20,
      ease: "power2.inOut",
      onComplete: function () {
        dynamicText.textContent = qualities[currentIndex];
        currentIndex = (currentIndex + 1) % qualities.length;

        gsap.to(dynamicText, {
          duration: 0.5,
          opacity: 1,
          y: 0,
          ease: "power2.out",
        });
      },
    });
  }

  // Changer le texte toutes les 2.5 secondes
  setInterval(changeQuality, 2500);

  // Animation initiale du personnage
  const character = document.getElementById("character3d");
  gsap.from(character, {
    duration: 1.5,
    x: -300,
    opacity: 1,
    ease: "power3.out",
    delay: 0.5,
  });

  // Header scroll effect
  const header = document.querySelector("header");

  window.addEventListener("scroll", () => {
    if (window.scrollY > 100) {
      header.classList.add("scrolled");
    } else {
      header.classList.remove("scrolled");
    }

    // Déplacer le personnage en fonction du scroll
    moveCharacterWithScroll();
  });

  // Suivre la position de la souris pour le fond interactif
  document.addEventListener("mousemove", (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;

    // Déplacer le personnage légèrement avec la souris
    if (characterVisible) {
      const character = document.getElementById("character3d");
      const moveX = (window.innerWidth / 2 - mouseX) / 100;
      const moveY = (window.innerHeight / 2 - mouseY) / 100;

      gsap.to(character, {
        duration: 1,
        x: `+=${moveX}`,
        y: `+=${moveY}`,
        ease: "power2.out",
      });
    }
  });

  // Animations au scroll avec GSAP ScrollTrigger
  gsap.registerPlugin(ScrollTrigger);

  // Animation des sections avec effet parallax
  gsap.utils.toArray("section").forEach((section, index) => {
    // Effet de parallax sur les sections
    gsap.from(section, {
      scrollTrigger: {
        trigger: section,
        start: "top 85%",
        end: "bottom 15%",
        toggleActions: "play none none reverse",
      },
      y: 80,
      opacity: 0,
      duration: 1.2,
      ease: "power3.out",
    });

    // Animation du personnage pour chaque section
    if (index > 0) {
      // Pas pour la première section (hero)
      ScrollTrigger.create({
        trigger: section,
        start: "top 70%",
        end: "bottom 30%",
        onEnter: () => moveCharacterToSection(section.id),
        onEnterBack: () => moveCharacterToSection(section.id),
      });
    }
  });

  // Animation des cartes projets
  gsap.utils.toArray(".project-card").forEach((card, i) => {
    gsap.from(card, {
      scrollTrigger: {
        trigger: card,
        start: "top 90%",
        toggleActions: "play none none reverse",
      },
      y: 80,
      opacity: 0,
      duration: 0.8,
      delay: i * 0.15,
      ease: "power3.out",
    });
  });

  // Animation des éléments de compétences
  gsap.utils.toArray(".skill-item").forEach((skill, i) => {
    gsap.from(skill, {
      scrollTrigger: {
        trigger: skill,
        start: "top 90%",
        toggleActions: "play none none reverse",
      },
      scale: 0.8,
      opacity: 0,
      rotationY: 30,
      duration: 0.8,
      delay: i * 0.1,
      ease: "back.out(1.7)",
    });
  });

  // Animation des sous-sections
  gsap.utils.toArray(".sub-section").forEach((section, i) => {
    gsap.from(section, {
      scrollTrigger: {
        trigger: section,
        start: "top 85%",
        toggleActions: "play none none reverse",
      },
      y: 100,
      opacity: 0,
      duration: 1.2,
      delay: i * 0.2,
      ease: "power3.out",
    });
  });

  // Animation du formulaire de contact
  gsap.from(".contact-form", {
    scrollTrigger: {
      trigger: ".contact",
      start: "top 70%",
      toggleActions: "play none none reverse",
    },
    y: 120,
    opacity: 0,
    scale: 0.9,
    duration: 1.5,
    ease: "power3.out",
  });

  // Effet de parallax pour la section hero
  const heroBg = document.querySelector(".hero");
  gsap.to(heroBg, {
    scrollTrigger: {
      trigger: ".hero",
      start: "top top",
      end: "bottom top",
      scrub: true,
    },
    backgroundPositionY: "30%",
    ease: "none",
  });

  // Effet de révélation du texte dans la hero
  gsap.from(".hero-text h1, .dynamic-text-container, .hero-text p", {
    duration: 1.5,
    y: 60,
    opacity: 0,
    stagger: 0.3,
    ease: "power3.out",
    delay: 0.3,
  });

  // Animation au survol des cartes de projets
  const projectCards = document.querySelectorAll(".project-card");
  projectCards.forEach((card) => {
    card.addEventListener("mouseenter", () => {
      gsap.to(card, {
        duration: 0.4,
        scale: 1.05,
        boxShadow: "0 30px 70px rgba(0, 243, 255, 0.2)",
        ease: "power2.out",
      });

      // Animation des tags
      const tags = card.querySelectorAll(".tag");
      gsap.to(tags, {
        duration: 0.3,
        y: -5,
        stagger: 0.05,
        ease: "power2.out",
      });
    });

    card.addEventListener("mouseleave", () => {
      gsap.to(card, {
        duration: 0.4,
        scale: 1,
        boxShadow: "0 25px 60px rgba(0, 243, 255, 0.15)",
        ease: "power2.out",
      });

      // Reset des tags
      const tags = card.querySelectorAll(".tag");
      gsap.to(tags, {
        duration: 0.3,
        y: 0,
        stagger: 0.05,
        ease: "power2.out",
      });
    });
  });

  // Animation au survol des compétences
  const skillItems = document.querySelectorAll(".skill-item");
  skillItems.forEach((skill) => {
    skill.addEventListener("mouseenter", () => {
      gsap.to(skill.querySelector(".skill-icon"), {
        duration: 0.4,
        scale: 1.3,
        rotation: 10,
        y: -5,
        ease: "power2.out",
      });
    });

    skill.addEventListener("mouseleave", () => {
      gsap.to(skill.querySelector(".skill-icon"), {
        duration: 0.4,
        scale: 1,
        rotation: 0,
        y: 0,
        ease: "power2.out",
      });
    });
  });

  // Animation du formulaire de contact
  const formInputs = document.querySelectorAll(
    ".form-group input, .form-group textarea"
  );
  formInputs.forEach((input) => {
    input.addEventListener("focus", () => {
      gsap.to(input, {
        duration: 0.3,
        boxShadow: "0 0 0 3px rgba(0, 243, 255, 0.3)",
        borderColor: "var(--primary)",
        ease: "power2.out",
      });
    });

    input.addEventListener("blur", () => {
      gsap.to(input, {
        duration: 0.3,
        boxShadow: "none",
        borderColor: "rgba(0, 243, 255, 0.1)",
        ease: "power2.out",
      });
    });
  });

  // Menu mobile
  const mobileMenuBtn = document.querySelector(".mobile-menu-btn");
  const navLinks = document.querySelector(".nav-links");

  mobileMenuBtn.addEventListener("click", () => {
    if (navLinks.style.display === "flex") {
      gsap.to(navLinks, {
        duration: 0.3,
        opacity: 0,
        y: -20,
        ease: "power2.out",
        onComplete: () => {
          navLinks.style.display = "none";
        },
      });
    } else {
      navLinks.style.display = "flex";
      navLinks.style.flexDirection = "column";
      navLinks.style.position = "absolute";
      navLinks.style.top = "100%";
      navLinks.style.right = "0";
      navLinks.style.background = "rgba(5, 5, 16, 0.95)";
      navLinks.style.backdropFilter = "blur(15px)";
      navLinks.style.padding = "20px";
      navLinks.style.borderRadius = "15px";
      navLinks.style.border = "1px solid rgba(0, 243, 255, 0.2)";
      navLinks.style.width = "250px";

      gsap.from(navLinks, {
        duration: 0.5,
        opacity: 0,
        y: -20,
        ease: "power2.out",
      });
    }
  });

  // Fermer le menu mobile en cliquant sur un lien
  document.querySelectorAll(".nav-links a").forEach((link) => {
    link.addEventListener("click", () => {
      if (window.innerWidth <= 768) {
        gsap.to(navLinks, {
          duration: 0.3,
          opacity: 0,
          y: -20,
          ease: "power2.out",
          onComplete: () => {
            navLinks.style.display = "none";
          },
        });
      }
    });
  });

  // Réinitialiser après 3 secondes
  setTimeout(() => {
    gsap.to(".btn-submit", {
      duration: 0.5,
      background: "linear-gradient(90deg, var(--primary), var(--primary-dark))",
      boxShadow: "0 10px 30px rgba(0, 243, 255, 0.4)",
      ease: "power2.out",
    });
    contactForm.reset();
  }, 3000);

  // Animation des icônes sociales au survol
  const socialLinks = document.querySelectorAll(".social-links a");
  socialLinks.forEach((link) => {
    link.addEventListener("mouseenter", () => {
      gsap.to(link, {
        duration: 0.4,
        rotationY: 360,
        scale: 1.2,
        ease: "power2.out",
      });
    });

    link.addEventListener("mouseleave", () => {
      gsap.to(link, {
        duration: 0.4,
        rotationY: 0,
        scale: 1,
        ease: "power2.out",
      });
    });
  });

  // Animation des étapes de processus
  const processSteps = document.querySelectorAll(".process-step");
  processSteps.forEach((step) => {
    step.addEventListener("mouseenter", () => {
      const number = step.querySelector(".step-number");
      gsap.to(number, {
        duration: 0.4,
        color: "rgba(0, 243, 255, 0.3)",
        scale: 1.1,
        ease: "power2.out",
      });
    });

    step.addEventListener("mouseleave", () => {
      const number = step.querySelector(".step-number");
      gsap.to(number, {
        duration: 0.4,
        color: "rgba(0, 243, 255, 0.1)",
        scale: 1,
        ease: "power2.out",
      });
    });
  });
}

// Initialiser le fond animé interactif
function initAnimatedBackground() {
  const bgContainer = document.getElementById("animatedBg");

  // Créer des particules
  for (let i = 0; i < 50; i++) {
    const particle = document.createElement("div");
    particle.classList.add("bg-particle");

    // Taille aléatoire
    const size = Math.random() * 100 + 20;
    particle.style.width = `${size}px`;
    particle.style.height = `${size}px`;

    // Position aléatoire
    particle.style.left = `${Math.random() * 100}%`;
    particle.style.top = `${Math.random() * 100}%`;

    // Animation
    gsap.to(particle, {
      duration: Math.random() * 10 + 10,
      x: `+=${Math.random() * 200 - 100}`,
      y: `+=${Math.random() * 200 - 100}`,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
    });

    // Pulsation
    gsap.to(particle, {
      duration: Math.random() * 3 + 2,
      scale: Math.random() * 0.5 + 0.5,
      opacity: Math.random() * 0.3 + 0.1,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
    });

    bgContainer.appendChild(particle);
  }

  // Créer des ondes de pulsation
  function createPulseRing() {
    const ring = document.createElement("div");
    ring.classList.add("pulse-ring");

    // Position aléatoire
    ring.style.left = `${Math.random() * 100}%`;
    ring.style.top = `${Math.random() * 100}%`;

    // Taille initiale
    const initialSize = Math.random() * 50 + 20;
    ring.style.width = `${initialSize}px`;
    ring.style.height = `${initialSize}px`;

    bgContainer.appendChild(ring);

    // Animation de l'onde
    gsap.to(ring, {
      duration: Math.random() * 3 + 2,
      width: `${initialSize * 20}px`,
      height: `${initialSize * 20}px`,
      opacity: 0,
      ease: "power2.out",
      onComplete: () => {
        ring.remove();
      },
    });

    // Créer une nouvelle onde après un délai aléatoire
    setTimeout(createPulseRing, Math.random() * 3000 + 1000);
  }

  // Démarrer les ondes
  createPulseRing();
  createPulseRing();
  createPulseRing();

  // Interaction avec la souris
  document.addEventListener("mousemove", (e) => {
    // Créer des particules au mouvement de la souris (avec modération)
    if (Math.random() > 0.7) {
      const trailParticle = document.createElement("div");
      trailParticle.classList.add("bg-particle");

      const size = Math.random() * 10 + 5;
      trailParticle.style.width = `${size}px`;
      trailParticle.style.height = `${size}px`;

      trailParticle.style.left = `${e.clientX}px`;
      trailParticle.style.top = `${e.clientY}px`;
      trailParticle.style.opacity = "0.3";
      trailParticle.style.background =
        "radial-gradient(circle, var(--accent), transparent)";

      bgContainer.appendChild(trailParticle);

      // Animation de la particule de traînée
      gsap.to(trailParticle, {
        duration: 1,
        x: `+=${Math.random() * 40 - 20}`,
        y: `+=${Math.random() * 40 - 20}`,
        opacity: 0,
        scale: 0,
        ease: "power2.out",
        onComplete: () => {
          trailParticle.remove();
        },
      });
    }
  });
}

// Initialiser le personnage 3D
function init3DCharacter() {
  // Ici, nous allons simuler avec une image animée et des effets CSS
  const character = document.getElementById("character3d");

  // Position initiale
  character.style.left = "10%";
  character.style.top = "30%";

  // Animation de pulsation
  gsap.to(character, {
    duration: 3,
    y: "-=20",
    repeat: -1,
    yoyo: true,
    ease: "sine.inOut",
  });

  // Animation de rotation légère
  gsap.to(character, {
    duration: 10,
    rotationY: 10,
    repeat: -1,
    yoyo: true,
    ease: "sine.inOut",
  });
}

// Déplacer le personnage vers une section spécifique
function moveCharacterToSection(sectionId) {
  const character = document.getElementById("character3d");
  const section = document.getElementById(sectionId);

  if (!section || !characterVisible) return;

  const sectionRect = section.getBoundingClientRect();
  const windowHeight = window.innerHeight;
  const windowWidth = window.innerWidth;

  // Calculer la nouvelle position
  let newLeft, newTop;

  switch (sectionId) {
    case "about":
      newLeft = "85%";
      newTop = "50%";
      break;
    case "process":
      newLeft = "15%";
      newTop = "60%";
      break;
    case "projects":
      newLeft = "80%";
      newTop = "40%";
      break;
    case "technologies":
      newLeft = "20%";
      newTop = "70%";
      break;
    case "contact":
      newLeft = "70%";
      newTop = "50%";
      break;
    default:
      newLeft = "10%";
      newTop = "30%";
  }

  // Animation du déplacement
  gsap.to(character, {
    duration: 1.5,
    left: newLeft,
    top: newTop,
    scale: sectionId === "home" ? 1 : 0.8,
    ease: "power3.inOut",
    onStart: () => {
      // Animation d'effet spécial
      gsap.to(character, {
        duration: 0.5,
        opacity: 0.7,
        scale: 0.9,
        yoyo: true,
        repeat: 1,
        ease: "power2.inOut",
      });
    },
  });

  // Afficher l'info-bulle du personnage
  const characterInfo = character.querySelector(".character-info");
  let infoText = "Développeur UI/UX ";

  switch (sectionId) {
    case "about":
      infoText = "En analyse de vos compétences";
      break;
    case "process":
      infoText = "Étudie votre processus UX";
      break;
    case "projects":
      infoText = "Examine vos projets";
      break;
    case "technologies":
      infoText = "Analyse votre stack technique";
      break;
    case "contact":
      infoText = "Prêt à communiquer";
      break;
  }

  characterInfo.textContent = infoText;

  // Afficher temporairement l'info-bulle
  gsap.to(characterInfo, {
    duration: 0.9,
    opacity: 1,
    delay: 0.5,
    onComplete: () => {
      gsap.to(characterInfo, {
        duration: 0.5,
        opacity: 0,
        delay: 2,
      });
    },
  });
}

// Déplacer le personnage en fonction du scroll
function moveCharacterWithScroll() {
  if (!characterVisible) return;

  const character = document.getElementById("character3d");
  const scrollPercent =
    window.scrollY / (document.body.scrollHeight - window.innerHeight);

  // Léger mouvement vertical avec le scroll
  gsap.to(character, {
    duration: 0.5,
    y: `+=${scrollPercent * 10}`,
    ease: "power2.out",
  });
}

// Redimensionnement de la fenêtre
window.addEventListener("resize", () => {
  // Réinitialiser la position du personnage sur mobile
  if (window.innerWidth <= 992) {
    characterVisible = false;
    document.getElementById("character3d").style.display = "none";
  } else {
    characterVisible = true;
    document.getElementById("character3d").style.display = "block";
    // Repositionner le personnage
    moveCharacterToSection("home");
  }
});

// Initialiser pour la taille d'écran actuelle
if (window.innerWidth <= 992) {
  characterVisible = false;
  document.getElementById("character3d").style.display = "none";
}
