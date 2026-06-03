/*
 * TAG Website Navigation System - MOBILE ONLY
 * Loads navbar-mobile.html and adapts links based on current page
 * Include this script at the end of body in all pages
 */

(function() {
    // Get current page filename
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    
    // Load navbar-mobile.html with dynamic cache busting
    const timestamp = new Date().getTime();
    fetch(`navbar-mobile.html?t=${timestamp}`)
        .then(response => response.text())
        .then(html => {
            // Insert navbar at the beginning of body
            const navbar = document.createElement('div');
            navbar.id = 'navbar-container-mobile';
            navbar.innerHTML = html;
            document.body.insertBefore(navbar, document.body.firstChild);
            
            // Adapt links based on current page
            adaptNavbarLinks(currentPage);
            
            // Setup mobile navigation
            setupMobileNavigation();
            
            // Setup smooth scroll for anchor links
            setupSmoothScroll();
        })
        .catch(error => console.error('Error loading mobile navbar:', error));
    
    /**
     * Adapt navbar links based on current page
     */
    function adaptNavbarLinks(currentPage) {
        const isHomePage = currentPage === 'index.html' || currentPage === '';
        const isFractionalPage = currentPage === 'fractional-services.html';
        const isOurWorkPage = currentPage === 'our-work.html';
        
        // Mobile logo link - always goes to home
        const mobileLogoLink = document.getElementById('nav-logo-link-mobile');
        if (mobileLogoLink) {
            if (isHomePage) {
                mobileLogoLink.href = '#';
                mobileLogoLink.onclick = function(e) {
                    e.preventDefault();
                    window.scrollTo({top: 0, behavior: 'smooth'});
                };
            } else {
                mobileLogoLink.href = 'index.html';
                mobileLogoLink.onclick = null;
            }
        }
    }
    
    /**
     * Setup mobile navigation functionality
     */
    function setupMobileNavigation() {
        const hamburgerBtn = document.getElementById('mobile-hamburger-mobile');
        const mobileMenu = document.getElementById('mobile-menu-mobile');
        const mobileMenuLinks = document.querySelectorAll('.mobile-menu-mobile a');
        const mobileDropdownBtns = document.querySelectorAll('.mobile-dropdown-btn-mobile');
        
        // Toggle hamburger menu
        if (hamburgerBtn && mobileMenu) {
            hamburgerBtn.addEventListener('click', function(e) {
                e.preventDefault();
                hamburgerBtn.classList.toggle('active');
                mobileMenu.classList.toggle('active');
            });
        }
        
        // Close menu when clicking on a link
        mobileMenuLinks.forEach(link => {
            link.addEventListener('click', function() {
                if (hamburgerBtn) hamburgerBtn.classList.remove('active');
                if (mobileMenu) mobileMenu.classList.remove('active');
                // Close any open dropdowns
                document.querySelectorAll('.mobile-dropdown-menu-mobile').forEach(menu => {
                    menu.classList.remove('active');
                });
                document.querySelectorAll('.mobile-dropdown-btn-mobile').forEach(btn => {
                    btn.classList.remove('active');
                });
            });
        });
        
        // Toggle mobile dropdowns
        mobileDropdownBtns.forEach(btn => {
            btn.addEventListener('click', function(e) {
                e.preventDefault();
                const menu = this.nextElementSibling;
                if (menu && menu.classList.contains('mobile-dropdown-menu-mobile')) {
                    const isActive = menu.classList.contains('active');
                    // Close all other dropdowns
                    document.querySelectorAll('.mobile-dropdown-menu-mobile').forEach(m => {
                        m.classList.remove('active');
                    });
                    document.querySelectorAll('.mobile-dropdown-btn-mobile').forEach(b => {
                        b.classList.remove('active');
                    });
                    // Toggle current dropdown
                    if (!isActive) {
                        menu.classList.add('active');
                        this.classList.add('active');
                    }
                }
            });
        });
    }
    
    /**
     * Setup smooth scroll for anchor links
     */
    function setupSmoothScroll() {
        document.addEventListener('click', function(e) {
            const link = e.target.closest('a[href^="#"]');
            if (link) {
                const href = link.getAttribute('href');
                if (href !== '#') {
                    e.preventDefault();
                    const target = document.querySelector(href);
                    if (target) {
                        target.scrollIntoView({behavior: 'smooth'});
                    }
                }
            }
        });
    }

})();
