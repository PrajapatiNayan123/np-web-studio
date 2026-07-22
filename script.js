/* =========================================================
   NP WEB STUDIO — script.js
   Vanilla JS only. No frameworks, no build step.
   ========================================================= */

document.addEventListener('DOMContentLoaded', () => {

  /* ---------------- LOADER ---------------- */
  const loader = document.getElementById('loader');
  if (loader) {
    window.addEventListener('load', () => {
      setTimeout(() => loader.classList.add('hide'), 900);
    });
    // fallback in case 'load' already fired
    setTimeout(() => loader.classList.add('hide'), 2200);
  }

  /* ---------------- STICKY NAVBAR ---------------- */
  const navbar = document.getElementById('navbar');
  if (navbar) {
    window.addEventListener('scroll', () => {
      navbar.classList.toggle('scrolled', window.scrollY > 40);
    });
  }

  /* ---------------- MOBILE NAV TOGGLE ---------------- */
  const navToggle = document.getElementById('navToggle');
  const navLinks = document.getElementById('navLinks');
  if (navToggle && navLinks) {
    navToggle.addEventListener('click', () => {
      navLinks.classList.toggle('open');
      navToggle.classList.toggle('active');
    });
    navLinks.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
      navLinks.classList.remove('open');
    }));
  }

  /* ---------------- RIPPLE EFFECT ON BUTTONS ---------------- */
  document.querySelectorAll('.btn').forEach(btn => {
    btn.addEventListener('click', function (e) {
      const rect = this.getBoundingClientRect();
      const ripple = document.createElement('span');
      ripple.className = 'ripple';
      ripple.style.left = (e.clientX - rect.left) + 'px';
      ripple.style.top = (e.clientY - rect.top) + 'px';
      this.appendChild(ripple);
      setTimeout(() => ripple.remove(), 650);
    });
  });

  /* ---------------- TYPING TEXT ANIMATION (hero headline) ---------------- */
  const typedEl = document.getElementById('typedText');
  if (typedEl) {
    const words = ['Every Business', 'Restaurants', 'Portfolios', 'Hospitals', 'Real Estate', 'Startups'];
    let wIndex = 0, cIndex = 0, deleting = false;

    function typeLoop() {
      const current = words[wIndex];
      if (!deleting) {
        cIndex++;
        typedEl.textContent = current.slice(0, cIndex);
        if (cIndex === current.length) {
          deleting = true;
          setTimeout(typeLoop, 1400);
          return;
        }
      } else {
        cIndex--;
        typedEl.textContent = current.slice(0, cIndex);
        if (cIndex === 0) {
          deleting = false;
          wIndex = (wIndex + 1) % words.length;
        }
      }
      setTimeout(typeLoop, deleting ? 45 : 85);
    }
    typeLoop();
  }

  /* ---------------- CODE TYPING ANIMATION (hero browser mock) ---------------- */
  const codeTyper = document.getElementById('codeTyper');
  if (codeTyper) {
    const codeLines = [
      '<span class="tok-com">// building your website...</span>',
      '<span class="tok-tag">&lt;section</span> <span class="tok-attr">class</span>=<span class="tok-str">"hero"</span><span class="tok-tag">&gt;</span>',
      '  <span class="tok-tag">&lt;h1&gt;</span>Grow Your Business<span class="tok-tag">&lt;/h1&gt;</span>',
      '  <span class="tok-tag">&lt;button&gt;</span>Get Started<span class="tok-tag">&lt;/button&gt;</span>',
      '<span class="tok-tag">&lt;/section&gt;</span>',
      '<span class="tok-com">// status: responsive ✓ fast ✓</span>'
    ];
    let li = 0;
    function typeNextLine() {
      if (li >= codeLines.length) { li = 0; codeTyper.innerHTML = ''; }
      const div = document.createElement('div');
      div.className = 'code-line';
      div.innerHTML = codeLines[li];
      codeTyper.appendChild(div);
      li++;
      if (codeTyper.children.length > 6) codeTyper.removeChild(codeTyper.firstChild);
      setTimeout(typeNextLine, 950);
    }
    typeNextLine();
  }

  /* ---------------- COUNTER ANIMATION ---------------- */
  const counters = document.querySelectorAll('.counter');
  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const target = +el.dataset.target;
        let val = 0;
        const step = Math.max(1, Math.ceil(target / 60));
        const tick = () => {
          val += step;
          if (val >= target) { el.textContent = target; return; }
          el.textContent = val;
          requestAnimationFrame(tick);
        };
        tick();
        counterObserver.unobserve(el);
      }
    });
  }, { threshold: 0.5 });
  counters.forEach(c => counterObserver.observe(c));

  /* ---------------- SCROLL REVEAL ---------------- */
  const revealEls = document.querySelectorAll('.reveal, .glass-card');
  revealEls.forEach(el => el.classList.add('reveal'));
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });
  document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

  /* ---------------- BACK TO TOP ---------------- */
  const backTop = document.getElementById('backTop');
  if (backTop) {
    window.addEventListener('scroll', () => {
      backTop.classList.toggle('show', window.scrollY > 500);
    });
    backTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  }

  /* =========================================================
     DATA-DRIVEN CONTENT (Services / Demos / Portfolio / FAQ)
     ========================================================= */

  const services = [
    ['🏢','Business Website','Professional site that establishes credibility online.'],
    ['🎨','Portfolio Website','Showcase your work with a striking personal gallery.'],
    ['🍽','Restaurant Website','Menus, gallery and location built to drive footfall.'],
    ['🏫','School Website','Admissions, notices and staff info in one clean hub.'],
    ['🏥','Hospital Website','Departments, doctors and appointments made simple.'],
    ['💪','Gym Website','Membership plans and class schedules that convert.'],
    ['🏘','Real Estate Website','Property listings with filters and enquiry forms.'],
    ['✈','Travel Website','Destinations and packages presented beautifully.'],
    ['💇','Salon Website','Services and booking built around your brand.'],
    ['🩺','Doctor Website','A trustworthy digital presence for your practice.'],
    ['⚖','Lawyer Website','Authoritative, professional and client-focused.'],
    ['☕','Cafe Website','Warm, visual menus and a welcoming first impression.'],
    ['🏗','Construction Website','Projects, services and enquiries in one place.'],
    ['🚀','Landing Page','A focused single page built to convert visitors.'],
    ['📝','Blog Website','Clean reading experience for your content.'],
    ['📰','News Website','Organized categories for fast-moving content.'],
    ['🛒','Ecommerce UI Demo','Storefront layout ready for your product catalog.'],
    ['👤','Personal Portfolio','A polished personal brand and resume site.']
  ];
  const servicesGrid = document.getElementById('servicesGrid');
  if (servicesGrid) {
    servicesGrid.innerHTML = services.map(([icon, title, desc]) => `
      <div class="glass-card service-card reveal">
        <div class="icon">${icon}</div>
        <div class="service-thumb">${icon}</div>
        <h3>${title}</h3>
        <p>${desc}</p>
      </div>
    `).join('');
  }

  const demos = [
    ['🍽','Restaurant Demo','Menu showcase, gallery and table booking flow.',['Menu','Gallery','Booking']],
    ['💪','Gym Demo','Class schedule, trainers and membership tiers.',['Plans','Trainers','Schedule']],
    ['🏥','Hospital Demo','Departments, doctor profiles and appointment form.',['Doctors','Appointments','Departments']],
    ['✈','Travel Demo','Destination packages with pricing and itinerary.',['Packages','Itinerary','Reviews']],
    ['🏫','School Demo','Admissions, faculty and event calendar.',['Admissions','Faculty','Events']],
    ['☕','Cafe Demo','Cozy menu layout with daily specials.',['Menu','Specials','Location']],
    ['🩺','Doctor Demo','Clean clinical layout with booking CTA.',['Profile','Services','Booking']],
    ['🏗','Construction Demo','Project gallery and service breakdown.',['Projects','Services','Quote']],
    ['🏘','Real Estate Demo','Listings grid with filters and enquiry form.',['Listings','Filters','Enquiry']],
    ['🎨','Portfolio Demo','Case-study style project showcase.',['Projects','About','Contact']],
    ['🏢','Business Demo','Corporate layout with services and team.',['Services','Team','Clients']],
    ['🚀','Landing Page Demo','Single focused page built to convert.',['Hero','Features','CTA']]
  ];
  const demoGrid = document.getElementById('demoGrid');
  if (demoGrid) {
    demoGrid.innerHTML = demos.map(([icon, title, desc, tags]) => `
      <div class="glass-card demo-card reveal">
        <div class="demo-shot"><span class="demo-emoji">${icon}</span></div>
        <div class="demo-body">
          <h3>${title}</h3>
          <p>${desc}</p>
          <div class="demo-tags">${tags.map(t => `<span class="tag">${t}</span>`).join('')}</div>
          <a href="https://wa.me/918200415499?text=Hello%20Nayan%2C%20I%20want%20to%20see%20the%20${encodeURIComponent(title)}." target="_blank" rel="noopener" class="btn btn-glass btn-sm btn-block">View Demo</a>
        </div>
      </div>
    `).join('');
  }

  const folioItems = [
    ['🏢','Corporate One','business','🏢'],
    ['🍽','Bella Cucina','restaurant','🍽'],
    ['🎨','Studio Folio','portfolio','🎨'],
    ['🩺','MediCare Plus','health','🩺'],
    ['🛒','ShopEase','ecommerce','🛒'],
    ['🏘','Urban Homes','business','🏘'],
    ['☕','Brew Point','restaurant','☕'],
    ['👤','Dev Portfolio','portfolio','👤'],
    ['🏥','City Hospital','health','🏥'],
    ['🚀','LaunchPad','business','🚀'],
    ['🍕','Pizza Nation','restaurant','🍕'],
    ['🛍','Fashion Cart','ecommerce','🛍']
  ];
  const folioGrid = document.getElementById('folioGrid');
  if (folioGrid) {
    folioGrid.innerHTML = folioItems.map(([label, cat, category, emoji], i) => `
      <div class="folio-item reveal" data-cat="${category}" data-index="${i}">
        <span class="folio-emoji">${emoji}</span>
        <div class="folio-overlay"><h4>${label}</h4><span>${category}</span></div>
      </div>
    `).join('');

    // filter buttons
    const filterBtns = document.querySelectorAll('.filter-btn');
    filterBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const filter = btn.dataset.filter;
        document.querySelectorAll('.folio-item').forEach(item => {
          const match = filter === 'all' || item.dataset.cat === filter;
          item.style.display = match ? '' : 'none';
        });
      });
    });

    // lightbox
    const lightbox = document.getElementById('lightbox');
    const lightboxInner = document.getElementById('lightboxInner');
    const lightboxClose = document.getElementById('lightboxClose');
    document.querySelectorAll('.folio-item').forEach(item => {
      item.addEventListener('click', () => {
        const idx = item.dataset.index;
        const [label, cat, category, emoji] = folioItems[idx];
        lightboxInner.innerHTML = `<div class="folio-emoji-lg">${emoji}</div><h3>${label}</h3><p style="margin-top:8px;color:var(--text-low);text-transform:capitalize;">${category} website concept</p>`;
        lightbox.classList.add('show');
      });
    });
    if (lightboxClose) lightboxClose.addEventListener('click', () => lightbox.classList.remove('show'));
    if (lightbox) lightbox.addEventListener('click', (e) => { if (e.target === lightbox) lightbox.classList.remove('show'); });
  }

  const faqs = [
    ['How long does it take to build a website?','Depending on the plan, delivery ranges from 3 days for Basic to 10 days for Premium projects.'],
    ['Do I need to provide content?','You can provide your own text and images, or I can help structure placeholder content you approve before launch.'],
    ['Is hosting and domain included?','No, domain and hosting are purchased separately and are not part of the website package price.'],
    ['Can I update the website myself later?','Yes, guidance is provided, and Advanced/Premium plans include a simple dashboard-style interface.'],
    ['What payment terms do you follow?','An advance payment is required to begin work, with the balance due on delivery.'],
    ['Will my website work on mobile?','Yes, every website is fully responsive and tested across desktop, tablet and mobile.'],
    ['Do you build ecommerce websites?','I build ecommerce-style UI demos; full payment gateway integration can be discussed separately.'],
    ['Can I request design changes?','Reasonable revisions are included during the build phase before final delivery.'],
    ['Do you provide SEO?','Basic on-page SEO is included; advanced SEO campaigns can be discussed as an add-on.'],
    ['What if I don\'t like the design?','We align on direction early through the demo style you choose, minimizing surprises at delivery.'],
    ['Can you redesign my existing website?','Yes, redesigns are welcome — share your current site and goals when you reach out.'],
    ['Do you sign an agreement?','Project scope and terms are confirmed over WhatsApp or email before work begins.'],
    ['Is support available after delivery?','Yes, WhatsApp support is available after launch for guidance and minor help.'],
    ['Can I upgrade my plan later?','Yes, you can upgrade to a higher plan and pay only the difference.'],
    ['How do I get started?','Simply click Contact Now or message on WhatsApp with your business details.']
  ];
  const faqList = document.getElementById('faqList');
  if (faqList) {
    faqList.innerHTML = faqs.map(([q, a]) => `
      <div class="faq-item reveal">
        <div class="faq-q"><span>${q}</span><span class="plus">+</span></div>
        <div class="faq-a"><div class="faq-a-inner">${a}</div></div>
      </div>
    `).join('');

    document.querySelectorAll('.faq-item').forEach(item => {
      const q = item.querySelector('.faq-q');
      const a = item.querySelector('.faq-a');
      q.addEventListener('click', () => {
        const isOpen = item.classList.contains('open');
        document.querySelectorAll('.faq-item.open').forEach(openItem => {
          openItem.classList.remove('open');
          openItem.querySelector('.faq-a').style.maxHeight = null;
        });
        if (!isOpen) {
          item.classList.add('open');
          a.style.maxHeight = a.scrollHeight + 'px';
        }
      });
    });
  }

  /* ---------------- TESTIMONIAL SLIDER ---------------- */
  const testiTrack = document.getElementById('testiTrack');
  const testiDotsWrap = document.getElementById('testiDots');
  if (testiTrack && testiDotsWrap) {
    const slides = testiTrack.querySelectorAll('.testi-slide');
    let current = 0;
    slides.forEach((_, i) => {
      const dot = document.createElement('span');
      if (i === 0) dot.classList.add('active');
      dot.addEventListener('click', () => goTo(i));
      testiDotsWrap.appendChild(dot);
    });
    const dots = testiDotsWrap.querySelectorAll('span');
    function goTo(i) {
      current = i;
      testiTrack.style.transform = `translateX(-${i * 100}%)`;
      dots.forEach(d => d.classList.remove('active'));
      dots[i].classList.add('active');
    }
    setInterval(() => goTo((current + 1) % slides.length), 5000);
  }

  /* ---------------- CONTACT FORM ---------------- */
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const msg = document.getElementById('contactMsg');
      msg.textContent = 'Message received! Opening WhatsApp to confirm the details...';
      msg.className = 'form-msg show ok';
      setTimeout(() => {
        const text = encodeURIComponent('Hello Nayan,\nI want a website for my business.');
        window.open(`https://wa.me/918200415499?text=${text}`, '_blank');
      }, 900);
      contactForm.reset();
    });
  }

  /* =========================================================
     LOCALSTORAGE AUTH (Register / Login / Dashboard)
     ========================================================= */

  // ---- Register page ----
  const registerForm = document.getElementById('registerForm');
  if (registerForm) {
    registerForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const msg = document.getElementById('registerMsg');
      const data = {
        name: document.getElementById('regName').value.trim(),
        business: document.getElementById('regBusiness').value.trim(),
        email: document.getElementById('regEmail').value.trim(),
        phone: document.getElementById('regPhone').value.trim(),
        businessType: document.getElementById('regType').value,
        password: document.getElementById('regPassword').value,
        package: 'Not Selected',
        status: 'Requirement Gathering',
        progress: 15,
        createdAt: new Date().toISOString()
      };
      const confirmPass = document.getElementById('regConfirm').value;

      if (data.password !== confirmPass) {
        msg.textContent = 'Passwords do not match.';
        msg.className = 'form-msg show err';
        return;
      }

      let users = JSON.parse(localStorage.getItem('npws_users') || '[]');
      if (users.some(u => u.email === data.email)) {
        msg.textContent = 'An account with this email already exists.';
        msg.className = 'form-msg show err';
        return;
      }

      users.push(data);
      localStorage.setItem('npws_users', JSON.stringify(users));

      msg.textContent = 'Registration Successful. Redirecting to login...';
      msg.className = 'form-msg show ok';
      registerForm.reset();
      setTimeout(() => { window.location.href = 'login.html'; }, 1400);
    });
  }

  // ---- Login page ----
  const loginForm = document.getElementById('loginForm');
  if (loginForm) {
    loginForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const msg = document.getElementById('loginMsg');
      const email = document.getElementById('loginEmail').value.trim();
      const password = document.getElementById('loginPassword').value;

      const users = JSON.parse(localStorage.getItem('npws_users') || '[]');
      const found = users.find(u => u.email === email && u.password === password);

      if (!found) {
        msg.textContent = 'Invalid email or password. Please register first if you don\'t have an account.';
        msg.className = 'form-msg show err';
        return;
      }

      localStorage.setItem('npws_current_user', email);
      msg.textContent = 'Login successful. Redirecting to your dashboard...';
      msg.className = 'form-msg show ok';
      setTimeout(() => { window.location.href = 'dashboard.html'; }, 1000);
    });
  }

  // ---- Dashboard page ----
  const dashRoot = document.getElementById('dashRoot');
  if (dashRoot) {
    const currentEmail = localStorage.getItem('npws_current_user');
    const users = JSON.parse(localStorage.getItem('npws_users') || '[]');
    const user = users.find(u => u.email === currentEmail);

    if (!user) {
      window.location.href = 'login.html';
    } else {
      document.getElementById('dashUserName').textContent = user.name;
      document.getElementById('dashBusiness').textContent = user.business || '—';
      document.getElementById('dashPackage').textContent = user.package || 'Not Selected';
      document.getElementById('dashStatus').textContent = user.status || 'Requirement Gathering';
      document.getElementById('dashAvatar').textContent = user.name.charAt(0).toUpperCase();
      document.getElementById('dashProgress').style.width = (user.progress || 15) + '%';
      document.getElementById('dashProgressLabel').textContent = (user.progress || 15) + '%';
    }

    const logoutBtn = document.getElementById('logoutBtn');
    if (logoutBtn) {
      logoutBtn.addEventListener('click', () => {
        localStorage.removeItem('npws_current_user');
        window.location.href = 'login.html';
      });
    }

    document.querySelectorAll('.upload-box').forEach(box => {
      box.addEventListener('click', () => {
        box.querySelector('span').textContent ? null : null;
        box.classList.add('uploaded');
        box.querySelector('.upload-label').textContent = 'File selected ✓ (demo only, not stored)';
      });
    });

    const supportBtn = document.getElementById('dashSupportBtn');
    if (supportBtn) {
      supportBtn.addEventListener('click', () => {
        window.open('https://wa.me/918200415499?text=Hello%20Nayan%2C%20I%20need%20support%20with%20my%20website%20project.', '_blank');
      });
    }
  }

});
