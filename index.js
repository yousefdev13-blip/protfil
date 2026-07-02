
const cursor = document.getElementById('cursor');
const follower = document.getElementById('cursor-follower');
let mouseX = 0, mouseY = 0;
let followerX = 0, followerY = 0;

document.addEventListener('mousemove', (e) => {
  mouseX = e.clientX;
  mouseY = e.clientY;
  cursor.style.transform = `translate(${mouseX - 5}px, ${mouseY - 5}px)`;
});

function animateFollower() {
  followerX += (mouseX - followerX) * 0.12;
  followerY += (mouseY - followerY) * 0.12;
  follower.style.transform = `translate(${followerX - 16}px, ${followerY - 16}px)`;
  requestAnimationFrame(animateFollower);
}
animateFollower();

 
const navToggle = document.getElementById('nav-toggle');
const navMobile = document.getElementById('nav-mobile');
if (navToggle && navMobile) {
  navToggle.addEventListener('click', () => {
    navToggle.classList.toggle('active');
    navMobile.classList.toggle('active');
  });
}

 
document.querySelectorAll('.nav-mobile-links a').forEach(link => {
  link.addEventListener('click', () => {
    navToggle.classList.remove('active');
    navMobile.classList.remove('active');
  });
});

 
document.querySelectorAll('a, button, .skill-card, .project-card, .contact-card').forEach(el => {
  el.addEventListener('mouseenter', () => {
    cursor.style.transform += ' scale(2)';
    follower.style.transform += ' scale(1.5)';
    follower.style.borderColor = 'rgba(168,85,247,0.8)';
  });
  el.addEventListener('mouseleave', () => {
    follower.style.borderColor = 'rgba(168,85,247,0.5)';
  });
});

 
window.addEventListener('load', () => {
  setTimeout(() => {
    const loader = document.getElementById('loader');
    loader.classList.add('hidden');
    document.body.style.overflow = 'auto';
  }, 800);
});

document.body.style.overflow = 'hidden';

 
const nav = document.getElementById('nav');
window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    nav.style.background = 'rgba(5,5,8,0.95)';
    nav.style.borderBottomColor = 'rgba(124,58,237,0.3)';
  } else {
    nav.style.background = 'rgba(5,5,8,0.8)';
    nav.style.borderBottomColor = 'rgba(124,58,237,0.2)';
  }
});

 
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

 
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, { threshold: 0.1 });
  
const revealElements = document.querySelectorAll(
  '.about-grid, .section-title, .section-label, .skills-grid, .projects-grid, .contact-cards, .contact-sub'
);
revealElements.forEach(el => {
  el.classList.add('reveal');
  revealObserver.observe(el);
});

 
const skillObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('animated');
    }
  });
}, { threshold: 0.3 });

document.querySelectorAll('.skill-card').forEach(card => {
  skillObserver.observe(card);
});

 
const cardObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      entry.target.style.transitionDelay = `${i * 0.1}s`;
      entry.target.classList.add('visible');
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.skill-card, .project-card, .contact-card').forEach(card => {
  card.classList.add('reveal');
  cardObserver.observe(card);
});

/* ===== TILT EFFECT on Project Cards ===== */
document.querySelectorAll('.project-card').forEach(card => {
  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const cx = rect.width / 2;
    const cy = rect.height / 2;
    const tiltX = ((y - cy) / cy) * 6;
    const tiltY = ((x - cx) / cx) * -6;
    card.style.transform = `translateY(-5px) rotateX(${tiltX}deg) rotateY(${tiltY}deg)`;
    card.style.transition = 'transform 0.1s ease';
  });
  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
    card.style.transition = 'all 0.4s ease';
  });
});

 
const trailContainer = document.createElement('div');
trailContainer.style.cssText = 'position:fixed;inset:0;pointer-events:none;z-index:9997;overflow:hidden;';
document.body.appendChild(trailContainer);

function spawnParticle(x, y) {
  const p = document.createElement('div');
  const size = Math.random() * 4 + 2;
  p.style.cssText = `
    position:absolute;
    width:${size}px;height:${size}px;
    border-radius:50%;
    background:rgba(168,85,247,${Math.random() * 0.5 + 0.2});
    left:${x}px;top:${y}px;
    pointer-events:none;
    transition:all 0.8s ease;
    box-shadow:0 0 ${size*2}px rgba(168,85,247,0.4);
  `;
  trailContainer.appendChild(p);
  requestAnimationFrame(() => {
    p.style.transform = `translate(${(Math.random()-0.5)*30}px, ${-20 - Math.random()*20}px) scale(0)`;
    p.style.opacity = '0';
  });
  setTimeout(() => p.remove(), 800);
}

let lastTrail = 0;
document.addEventListener('mousemove', (e) => {
  if (window.innerWidth > 768) {
    const now = Date.now();
    if (now - lastTrail > 50) {
      spawnParticle(e.clientX, e.clientY);
      lastTrail = now;
    }
  }
});
  
const showAllBtn = document.getElementById('show-all-projects');
if (showAllBtn) {
  showAllBtn.addEventListener('click', () => {
    const hiddenProjects = document.querySelectorAll('.project-card.hidden-project');
    hiddenProjects.forEach(card => {
      card.classList.toggle('visible');
    });
const isExpanded = showAllBtn.textContent.includes('↓');
    showAllBtn.innerHTML = isExpanded ? 'Hide <span>↑</span>' : 'View All <span>↓</span>';
  });
}

 
const statNums = document.querySelectorAll('.stat-num');
const countObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const el = entry.target;
      if (el.textContent === '∞') return;
      const final = parseInt(el.textContent);
      if (isNaN(final)) return;
      let current = 0;
      const duration = 1200;
      const step = duration / final;
      const timer = setInterval(() => {
        current++;
        el.textContent = current + '+';
        if (current >= final) {
          el.textContent = final + '+';
          clearInterval(timer);
        }
      }, step);
      countObserver.unobserve(el);
    }
  });
}, { threshold: 0.5 });

statNums.forEach(el => countObserver.observe(el));