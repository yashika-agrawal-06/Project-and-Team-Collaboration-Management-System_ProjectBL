// js/nav-toggle.js - Mobile Sidebar Drawer
(function () {
  var toggle = document.querySelector('.navbar__toggle');
  var sidebar = document.getElementById('mobile-sidebar');
  var overlay = document.getElementById('sidebar-overlay');
  var navbar = document.getElementById('main-navbar');

  if (!toggle || !sidebar || !overlay) return;

  function openSidebar() {
    sidebar.classList.add('sidebar--open');
    overlay.classList.add('sidebar__overlay--visible');
    toggle.setAttribute('aria-expanded', 'true');
    toggle.innerHTML = '&times;'; // X icon
    document.body.style.overflow = 'hidden';
  }

  function closeSidebar() {
    sidebar.classList.remove('sidebar--open');
    overlay.classList.remove('sidebar__overlay--visible');
    toggle.setAttribute('aria-expanded', 'false');
    toggle.innerHTML = '&#9776;'; // Hamburger icon
    document.body.style.overflow = '';
  }

  function toggleSidebar() {
    if (sidebar.classList.contains('sidebar--open')) {
      closeSidebar();
    } else {
      openSidebar();
    }
  }

  // Toggle button
  toggle.addEventListener('click', toggleSidebar);

  // Close on overlay click
  overlay.addEventListener('click', closeSidebar);

  // Close on link click (mobile)
  sidebar.querySelectorAll('a').forEach(function (link) {
    link.addEventListener('click', closeSidebar);
  });

  // Close on Escape key
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && sidebar.classList.contains('sidebar--open')) {
      closeSidebar();
    }
  });

  // Close on resize to desktop
  window.addEventListener('resize', function () {
    if (window.innerWidth > 900 && sidebar.classList.contains('sidebar--open')) {
      closeSidebar();
    }
  });

  // Highlight active link in sidebar based on current page
  var currentPath = window.location.pathname.split('/').pop() || 'dashboard.html';
  var activeLink = sidebar.querySelector('a[href="' + currentPath + '"]');
  if (activeLink) {
    activeLink.style.background = '#eef2ff';
    activeLink.style.color = '#4f46e5';
    activeLink.style.fontWeight = '600';
  }
})();