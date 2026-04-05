/* ============================================
   PRISM — Creative Art Showcase
   script.js
   ============================================ */

'use strict';

// ── Custom Cursor ──────────────────────────────
const cursor      = document.getElementById('cursor');
const cursorTrail = document.getElementById('cursorTrail');

let mouseX = 0, mouseY = 0;
let trailX = 0, trailY = 0;

document.addEventListener('mousemove', (e) => {
  mouseX = e.clientX;
  mouseY = e.clientY;
  cursor.style.left = mouseX + 'px';
  cursor.style.top  = mouseY + 'px';
});

// Smooth trailing cursor
function animateTrail() {
  trailX += (mouseX - trailX) * 0.1;
  trailY += (mouseY - trailY) * 0.1;
  cursorTrail.style.left = trailX + 'px';
  cursorTrail.style.top  = trailY + 'px';
  requestAnimationFrame(animateTrail);
}
animateTrail();


// ── Navbar Scroll ──────────────────────────────
const navbar = document.getElementById('navbar');
let lastScroll = 0;

window.addEventListener('scroll', () => {
  const scrollY = window.scrollY;

  if (scrollY > 60) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }

  // Hide/show navbar on scroll direction
  if (scrollY > lastScroll && scrollY > 200) {
    navbar.style.transform = 'translateY(-100%)';
  } else {
    navbar.style.transform = 'translateY(0)';
  }
  lastScroll = scrollY;
}, { passive: true });

navbar.style.transition = 'transform 0.4s ease, background 0.4s ease, padding 0.4s ease, backdrop-filter 0.4s ease';


// ── Scroll Reveal ──────────────────────────────
const revealElements = document.querySelectorAll(
  '.reveal-up, .reveal-left, .reveal-right, .reveal-card'
);

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const el    = entry.target;
      const delay = parseInt(el.dataset.delay || 0);
      setTimeout(() => el.classList.add('revealed'), delay);
      observer.unobserve(el);
    }
  });
}, { threshold: 0.12 });

revealElements.forEach(el => observer.observe(el));


// ── Gallery Filter ─────────────────────────────
const filterBtns  = document.querySelectorAll('.filter-btn');
const galleryCards = document.querySelectorAll('.gallery-card');

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    // Update active
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    const filter = btn.dataset.filter;

    galleryCards.forEach((card, i) => {
      const cat = card.dataset.category;
      const show = filter === 'all' || cat === filter;

      if (show) {
        card.classList.remove('hidden');
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px) scale(0.96)';
        setTimeout(() => {
          card.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
          card.style.opacity = '1';
          card.style.transform = 'translateY(0) scale(1)';
        }, i * 60);
      } else {
        card.style.opacity = '0';
        card.style.transform = 'scale(0.9)';
        setTimeout(() => card.classList.add('hidden'), 350);
      }
    });
  });
});


// ── Animated Counters ──────────────────────────
const statNumbers = document.querySelectorAll('.stat-number');

function animateCounter(el, target, duration = 1800) {
  let start = 0;
  const step = target / (duration / 16);

  const tick = () => {
    start += step;
    if (start >= target) {
      el.textContent = target;
    } else {
      el.textContent = Math.floor(start);
      requestAnimationFrame(tick);
    }
  };
  tick();
}

const statsObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const el = entry.target;
      const target = parseInt(el.dataset.target);
      animateCounter(el, target);
      statsObserver.unobserve(el);
    }
  });
}, { threshold: 0.5 });

statNumbers.forEach(el => statsObserver.observe(el));


// ── Contact Form ───────────────────────────────
const sendBtn     = document.getElementById('sendBtn');
const formSuccess = document.getElementById('formSuccess');
const inputName   = document.getElementById('inputName');
const inputEmail  = document.getElementById('inputEmail');
const inputMsg    = document.getElementById('inputMsg');

sendBtn.addEventListener('click', () => {
  const name  = inputName.value.trim();
  const email = inputEmail.value.trim();
  const msg   = inputMsg.value.trim();

  if (!name || !email || !msg) {
    shakeBtnError();
    return;
  }

  if (!isValidEmail(email)) {
    inputEmail.style.borderColor = '#ff3cac';
    setTimeout(() => inputEmail.style.borderColor = '', 1500);
    return;
  }

  // Simulate send
  sendBtn.textContent = 'Sending…';
  sendBtn.disabled    = true;
  sendBtn.style.opacity = '0.7';

  setTimeout(() => {
    sendBtn.style.opacity = '1';
    sendBtn.innerHTML = '<span class="btn-text">Sent ✦</span>';
    sendBtn.style.background = 'linear-gradient(135deg,#04e762,#00d4ff)';

    formSuccess.style.display = 'block';

    inputName.value  = '';
    inputEmail.value = '';
    inputMsg.value   = '';

    setTimeout(() => {
      sendBtn.innerHTML = '<span class="btn-text">Send Message</span><span class="btn-icon">→</span>';
      sendBtn.style.background = '';
      sendBtn.disabled = false;
      formSuccess.style.display = 'none';
    }, 4000);
  }, 1400);
});

function shakeBtnError() {
  sendBtn.classList.add('shake');
  sendBtn.style.background = 'linear-gradient(135deg,#ff3cac,#ff6b35)';
  setTimeout(() => {
    sendBtn.classList.remove('shake');
    sendBtn.style.background = '';
  }, 600);
}

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

// Add shake keyframe via JS
const styleTag = document.createElement('style');
styleTag.textContent = `
  @keyframes shake {
    0%,100% { transform: translateX(0); }
    20%      { transform: translateX(-8px); }
    40%      { transform: translateX(8px); }
    60%      { transform: translateX(-5px); }
    80%      { transform: translateX(5px); }
  }
  .shake { animation: shake 0.5s ease; }
`;
document.head.appendChild(styleTag);


// ── Tilt Effect on Gallery Cards ──────────────
galleryCards.forEach(card => {
  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width  - 0.5) * 10;
    const y = ((e.clientY - rect.top ) / rect.height - 0.5) * -10;
    card.style.transform = `translateY(-6px) rotateX(${y}deg) rotateY(${x}deg)`;
    card.style.transition = 'transform 0.1s';
  });

  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
    card.style.transition = 'transform 0.5s cubic-bezier(0.34, 1.56, 0.64, 1)';
  });
});


// ── Parallax Hero Blobs ────────────────────────
const blobs = document.querySelectorAll('.blob');

window.addEventListener('mousemove', (e) => {
  const cx = window.innerWidth  / 2;
  const cy = window.innerHeight / 2;
  const dx = (e.clientX - cx) / cx;
  const dy = (e.clientY - cy) / cy;

  blobs.forEach((blob, i) => {
    const depth = (i + 1) * 12;
    blob.style.transform = `translate(${dx * depth}px, ${dy * depth}px)`;
    blob.style.transition = 'transform 0.8s ease';
  });
}, { passive: true });


// ── Smooth scroll for nav links ────────────────
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', (e) => {
    const target = document.querySelector(a.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });

    // Close mobile nav if open
    const collapse = document.getElementById('navMenu');
    if (collapse.classList.contains('show')) {
      bootstrap.Collapse.getInstance(collapse)?.hide();
    }
  });
});


// ── Marquee pause on hover ─────────────────────
const marqueeTrack = document.querySelector('.marquee-track');
marqueeTrack.addEventListener('mouseenter', () => {
  marqueeTrack.style.animationPlayState = 'paused';
});
marqueeTrack.addEventListener('mouseleave', () => {
  marqueeTrack.style.animationPlayState = 'running';
});


// ── Page Load Animation ────────────────────────
window.addEventListener('load', () => {
  document.body.style.opacity = '0';
  document.body.style.transition = 'opacity 0.6s ease';
  requestAnimationFrame(() => {
    document.body.style.opacity = '1';
  });

  // Stagger hero elements
  const heroReveal = document.querySelectorAll('.hero-section .reveal-up');
  heroReveal.forEach((el, i) => {
    const base  = parseInt(el.dataset.delay || 0);
    const extra = i * 80;
    setTimeout(() => el.classList.add('revealed'), base + extra + 200);
  });
});

// ── Live Clock ─────────────────────────────────
function updateClock() {
  const el = document.getElementById('heroTime');
  if (!el) return;
  const now = new Date();
  const h = String(now.getHours()).padStart(2, '0');
  const m = String(now.getMinutes()).padStart(2, '0');
  const s = String(now.getSeconds()).padStart(2, '0');
  el.textContent = `${h}:${m}:${s}`;
}
updateClock();
setInterval(updateClock, 1000);

// ── Card Stack Cycle on click ──────────────────
const stackFront = document.getElementById('stackFront');
const images = ['1.jpg','2.jpg','3.jpg','4.jpg','5.jpg','6.jpg','7.jpg'];
const labels  = ['Digital Art','Painting','Motion','Photography','Digital Art','Painting','Photography'];
let stackIdx = 0;

if (stackFront) {
  stackFront.addEventListener('click', () => {
    stackIdx = (stackIdx + 1) % images.length;
    const img = stackFront.querySelector('.stack-img');
    const lbl = stackFront.querySelector('.stack-label');

    stackFront.style.transition = 'transform 0.3s ease, opacity 0.2s';
    stackFront.style.opacity = '0';
    stackFront.style.transform = 'scale(0.92) translateY(10px)';

    setTimeout(() => {
      img.style.backgroundImage = `url('${images[stackIdx]}')`;
      lbl.textContent = labels[stackIdx];
      stackFront.style.opacity = '1';
      stackFront.style.transform = '';
    }, 220);
  });
}

// ══════════════════════════════════════════════
//  AUTH / LOGIN SECTION
// ══════════════════════════════════════════════

// ── Tab Switcher ───────────────────────────────
function switchTab(tab) {
  const loginForm  = document.getElementById('loginForm');
  const signupForm = document.getElementById('signupForm');
  const tabLogin   = document.getElementById('tabLogin');
  const tabSignup  = document.getElementById('tabSignup');
  const slider     = document.getElementById('tabSlider');
  const success    = document.getElementById('authSuccess');

  success.style.display = 'none';

  if (tab === 'login') {
    loginForm.style.display  = 'block';
    signupForm.style.display = 'none';
    tabLogin.classList.add('active');
    tabSignup.classList.remove('active');
    slider.classList.remove('right');
  } else {
    loginForm.style.display  = 'none';
    signupForm.style.display = 'block';
    tabSignup.classList.add('active');
    tabLogin.classList.remove('active');
    slider.classList.add('right');
  }
}

// ── Toggle Password Visibility ─────────────────
function togglePwd(inputId, btn) {
  const input = document.getElementById(inputId) || document.querySelector(`#${inputId}`);
  if (!input) return;
  if (input.type === 'password') {
    input.type = 'text';
    if (btn) btn.textContent = '🙈';
  } else {
    input.type = 'password';
    if (btn) btn.textContent = '👁';
  }
}

// ── Password Strength Checker ──────────────────
function checkStrength(val, fillId, labelId, wrapId) {
  const wrap  = document.getElementById(wrapId);
  const fill  = document.getElementById(fillId);
  const label = document.getElementById(labelId);
  if (!wrap || !fill || !label) return;

  wrap.style.display = val.length > 0 ? 'flex' : 'none';

  let score = 0;
  if (val.length >= 8)          score++;
  if (/[A-Z]/.test(val))        score++;
  if (/[0-9]/.test(val))        score++;
  if (/[^A-Za-z0-9]/.test(val)) score++;

  const levels = [
    { pct: '25%',  color: '#ff5c5c', text: 'Weak'    },
    { pct: '50%',  color: '#ff9f43', text: 'Fair'    },
    { pct: '75%',  color: '#f7c948', text: 'Good'    },
    { pct: '100%', color: '#04e762', text: 'Strong ✦' },
  ];
  const lvl = levels[Math.max(score - 1, 0)];
  fill.style.width      = lvl.pct;
  fill.style.background = lvl.color;
  label.textContent     = lvl.text;
  label.style.color     = lvl.color;

  // Update rule checklist (signup only)
  updateRules(val);
}

function updateRules(val) {
  const rules = {
    'rule-len':   val.length >= 8,
    'rule-upper': /[A-Z]/.test(val),
    'rule-num':   /[0-9]/.test(val),
    'rule-sym':   /[^A-Za-z0-9]/.test(val),
  };
  const labels = {
    'rule-len':   '8 characters',
    'rule-upper': 'Uppercase letter',
    'rule-num':   'Number',
    'rule-sym':   'Special character',
  };

  for (const [id, passed] of Object.entries(rules)) {
    const el = document.getElementById(id);
    if (!el) continue;
    el.textContent = (passed ? '✓ ' : '✗ ') + labels[id];
    el.classList.toggle('passed', passed);
  }
}

// ── Validation Helpers ─────────────────────────
function setError(inputId, errId, msg) {
  const input = document.getElementById(inputId);
  const err   = document.getElementById(errId);
  if (input) input.classList.add('invalid');
  if (err)   err.textContent = msg;
  return false;
}

function clearError(inputId, errId) {
  const input = document.getElementById(inputId);
  const err   = document.getElementById(errId);
  if (input) { input.classList.remove('invalid'); input.classList.add('valid'); }
  if (err)   err.textContent = '';
}

function isEmail(v) { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v); }

// ── Real-time validation on blur ───────────────
document.addEventListener('DOMContentLoaded', () => {
  // login fields
  const lEmail = document.getElementById('loginEmail');
  const lPwd   = document.getElementById('loginPassword');

  if (lEmail) lEmail.addEventListener('blur', () => {
    isEmail(lEmail.value.trim())
      ? clearError('loginEmail','loginEmailErr')
      : setError('loginEmail','loginEmailErr','Please enter a valid email');
  });

  if (lPwd) lPwd.addEventListener('focus', () => {
    const w = document.getElementById('loginStrengthWrap');
    if (w) w.style.display = 'flex';
  });

  if (lPwd) lPwd.addEventListener('input', () => {
    checkStrength(lPwd.value,'loginStrengthFill','loginStrengthLabel','loginStrengthWrap');
  });

  // signup fields
  const sEmail = document.getElementById('signupEmail');
  if (sEmail) sEmail.addEventListener('blur', () => {
    isEmail(sEmail.value.trim())
      ? clearError('signupEmail','signupEmailErr')
      : setError('signupEmail','signupEmailErr','Enter a valid email address');
  });

  const sFirst = document.getElementById('signupFirst');
  if (sFirst) sFirst.addEventListener('blur', () => {
    sFirst.value.trim().length >= 2
      ? clearError('signupFirst','signupFirstErr')
      : setError('signupFirst','signupFirstErr','Required');
  });

  const sConfirm = document.getElementById('signupConfirm');
  if (sConfirm) sConfirm.addEventListener('blur', () => {
    const pwd = document.getElementById('signupPassword');
    if (pwd && sConfirm.value === pwd.value && sConfirm.value.length > 0) {
      clearError('signupConfirm','signupConfirmErr');
    } else {
      setError('signupConfirm','signupConfirmErr','Passwords do not match');
    }
  });
});

// ── Handle Login Submit ────────────────────────
function handleLogin() {
  let valid = true;
  const email = document.getElementById('loginEmail').value.trim();
  const pwd   = document.getElementById('loginPassword').value;

  if (!isEmail(email)) {
    setError('loginEmail','loginEmailErr','Please enter a valid email'); valid = false;
  } else { clearError('loginEmail','loginEmailErr'); }

  if (pwd.length < 6) {
    setError('loginPassword','loginPwdErr','Password must be at least 6 characters'); valid = false;
  } else { clearError('loginPassword','loginPwdErr'); }

  if (!valid) return;

  // Loading state
  const btn = document.getElementById('loginBtn');
  const txt = document.getElementById('loginBtnText');
  btn.disabled = true;
  txt.textContent = 'Signing in…';

  setTimeout(() => {
    showAuthSuccess(
      `Welcome back! 👋`,
      `You're now signed in as ${email}`
    );
    btn.disabled = false;
    txt.textContent = 'Sign In';
  }, 1500);
}

// ── Handle Signup Submit ───────────────────────
function handleSignup() {
  let valid = true;

  const first   = document.getElementById('signupFirst').value.trim();
  const email   = document.getElementById('signupEmail').value.trim();
  const pwd     = document.getElementById('signupPassword').value;
  const confirm = document.getElementById('signupConfirm').value;
  const terms   = document.getElementById('agreeTerms').checked;

  if (first.length < 2) {
    setError('signupFirst','signupFirstErr','First name is required'); valid = false;
  } else { clearError('signupFirst','signupFirstErr'); }

  if (!isEmail(email)) {
    setError('signupEmail','signupEmailErr','Enter a valid email'); valid = false;
  } else { clearError('signupEmail','signupEmailErr'); }

  if (pwd.length < 8) {
    setError('signupPassword','signupPwdErr','Password must be at least 8 characters'); valid = false;
  } else { clearError('signupPassword','signupPwdErr'); }

  if (pwd !== confirm || confirm.length === 0) {
    setError('signupConfirm','signupConfirmErr','Passwords do not match'); valid = false;
  } else { clearError('signupConfirm','signupConfirmErr'); }

  if (!terms) {
    const termsErr = document.getElementById('termsErr');
    if (termsErr) termsErr.textContent = 'You must agree to the terms';
    valid = false;
  } else {
    const termsErr = document.getElementById('termsErr');
    if (termsErr) termsErr.textContent = '';
  }

  if (!valid) return;

  const btn = document.querySelector('#signupForm .auth-submit-btn');
  const txt = document.getElementById('signupBtnText');
  if (btn) btn.disabled = true;
  if (txt) txt.textContent = 'Creating account…';

  setTimeout(() => {
    showAuthSuccess(
      `You're in, ${first}! ✦`,
      `Account created for ${email}. Welcome to PRISM Studio.`
    );
    if (btn) btn.disabled = false;
    if (txt) txt.textContent = 'Create Account';
  }, 1800);
}

// ── Show Success Screen ────────────────────────
function showAuthSuccess(title, msg) {
  document.getElementById('loginForm').style.display  = 'none';
  document.getElementById('signupForm').style.display = 'none';
  const s = document.getElementById('authSuccess');
  document.getElementById('authSuccessTitle').textContent = title;
  document.getElementById('authSuccessMsg').textContent   = msg;
  s.style.display = 'block';
}

// ── Social Login Placeholder ───────────────────
function socialLogin(provider) {
  showAuthSuccess(
    `Signed in with ${provider} ✦`,
    `You're now connected via ${provider}. Welcome to PRISM Studio.`
  );
}

// ── Forgot Password Placeholder ────────────────
const forgotLink = document.getElementById('forgotLink');
if (forgotLink) {
  forgotLink.addEventListener('click', (e) => {
    e.preventDefault();
    const email = document.getElementById('loginEmail').value.trim();
    const err   = document.getElementById('loginEmailErr');
    if (!isEmail(email)) {
      setError('loginEmail','loginEmailErr','Enter your email first, then click forgot password');
      return;
    }
    if (err) {
      err.style.color = 'var(--c-accent3)';
      err.textContent = `✦ Reset link sent to ${email}`;
      setTimeout(() => {
        err.style.color = '';
        err.textContent = '';
      }, 4000);
    }
  });
}