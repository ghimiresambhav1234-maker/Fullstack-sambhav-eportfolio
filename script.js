// navbar scroll effect
var navbar = document.getElementById('navbar');

if (navbar) {
  window.addEventListener('scroll', function() {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      // Only remove scrolled on index page (pages with .intro)
      if (document.querySelector('.intro')) {
        navbar.classList.remove('scrolled');
      }
    }
  });
}

// mobile menu
var menuToggle = document.getElementById('menuToggle');
var navMenu = document.getElementById('navMenu');

if (menuToggle && navMenu) {
  menuToggle.addEventListener('click', function() {
    navMenu.classList.toggle('open');
  });

  // close menu when you click a link
  var menuLinks = navMenu.querySelectorAll('a');
  for (var i = 0; i < menuLinks.length; i++) {
    menuLinks[i].addEventListener('click', function() {
      navMenu.classList.remove('open');
    });
  }
}

// smooth scroll for anchor links (only for same-page anchors)
var anchors = document.querySelectorAll('a[href^="#"]');
for (var i = 0; i < anchors.length; i++) {
  anchors[i].addEventListener('click', function(e) {
    var href = this.getAttribute('href');
    if (href && href.length > 1) {
      var target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth' });
      }
    }
  });
}

// fade-in on scroll (Intersection Observer)
var fadeEls = document.querySelectorAll('.fade-in');
if (fadeEls.length > 0) {
  var observer = new IntersectionObserver(function(entries) {
    entries.forEach(function(entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, { threshold: 0.12 });

  fadeEls.forEach(function(el) { observer.observe(el); });
}

// animated stat counters (index page only)
function animateCounters() {
  var counters = document.querySelectorAll('.stat-number');
  counters.forEach(function(counter) {
    var target = parseInt(counter.getAttribute('data-count'));
    var current = 0;
    var step = Math.max(1, Math.floor(target / 30));
    var timer = setInterval(function() {
      current += step;
      if (current >= target) {
        current = target;
        clearInterval(timer);
      }
      counter.textContent = current;
    }, 60);
  });
}

var heroStats = document.querySelector('.hero-stats');
if (heroStats) {
  var heroObserver = new IntersectionObserver(function(entries) {
    if (entries[0].isIntersecting) {
      animateCounters();
      heroObserver.disconnect();
    }
  }, { threshold: 0.5 });
  heroObserver.observe(heroStats);
}

// floating particles in hero (index page only)
function createParticles() {
  var container = document.getElementById('particles');
  if (!container) return;
  for (var i = 0; i < 30; i++) {
    var p = document.createElement('div');
    p.style.cssText = 
      'position:absolute;width:' + (Math.random() * 4 + 1) + 'px;' +
      'height:' + (Math.random() * 4 + 1) + 'px;' +
      'background:rgba(129,140,248,' + (Math.random() * 0.3 + 0.05) + ');' +
      'border-radius:50%;' +
      'top:' + (Math.random() * 100) + '%;' +
      'left:' + (Math.random() * 100) + '%;' +
      'animation:particleFloat ' + (Math.random() * 8 + 6) + 's ease-in-out infinite ' + (Math.random() * 5) + 's;';
    container.appendChild(p);
  }
  var style = document.createElement('style');
  style.textContent = '@keyframes particleFloat{0%,100%{transform:translate(0,0);opacity:0.3}50%{transform:translate(' + 
    (Math.random()*40-20) + 'px,' + (Math.random()*-40-10) + 'px);opacity:0.8}}';
  document.head.appendChild(style);
}
createParticles();

// copy code button
function copyCode(btn) {
  var code = btn.closest('.code-box').querySelector('code');
  navigator.clipboard.writeText(code.textContent).then(function() {
    btn.innerHTML = '<i class="fa-solid fa-check"></i>';
    setTimeout(function() {
      btn.innerHTML = '<i class="fa-regular fa-copy"></i>';
    }, 1500);
  });
}
