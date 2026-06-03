/**
 * TAG Website Navigation System - DESKTOP ONLY
 * Loads navbar-desktop.html and adapts links based on current page
 * Include this script at the end of body in all pages
 */

(function() {
    // Get current page filename
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    
    // Load navbar-desktop-v2.html with dynamic cache busting
    const timestamp = new Date().getTime();
    fetch(`navbar-desktop-v2.html?t=${timestamp}`)
        .then(response => response.text())
        .then(html => {
            // Insert navbar at the beginning of body
            const navbar = document.createElement('div');
            navbar.id = 'navbar-container';
            navbar.innerHTML = html;
            document.body.insertBefore(navbar, document.body.firstChild);
            
            // Adapt links based on current page
            adaptNavbarLinks(currentPage);
            
            // Setup desktop dropdown functionality
            setupDesktopDropdown();
            
            // Setup smooth scroll for anchor links
            setupSmoothScroll();
        })
        .catch(error => console.error('Error loading navbar:', error));
    
    /**
     * Adapt navbar links based on current page
     */
    function adaptNavbarLinks(currentPage) {
        const isHomePage = currentPage === 'index.html' || currentPage === '';
        const isFractionalPage = currentPage === 'fractional-services.html';
        const isOurWorkPage = currentPage === 'our-work.html';
        
        // Desktop logo link - always goes to home
        const desktopLogoLink = document.getElementById('nav-logo-link');
        if (desktopLogoLink) {
            if (isHomePage) {
                desktopLogoLink.href = '#';
                desktopLogoLink.onclick = function(e) {
                    e.preventDefault();
                    window.scrollTo({top: 0, behavior: 'smooth'});
                };
            } else {
                desktopLogoLink.href = 'index.html';
                desktopLogoLink.onclick = null;
            }
        }
        
        // Our Work link
        const ourWorkLink = document.getElementById('nav-our-work');
        if (ourWorkLink) {
            if (isOurWorkPage) {
                ourWorkLink.href = '#';
                ourWorkLink.onclick = function(e) {
                    e.preventDefault();
                    window.scrollTo({top: 0, behavior: 'smooth'});
                };
            } else {
                ourWorkLink.href = 'our-work.html';
                ourWorkLink.onclick = null;
            }
        }
        
        // Services dropdown links
        const systemsArchLink = document.getElementById('nav-systems-arch');
        const talentCapLink = document.getElementById('nav-talent-cap');
        const workflowAutoLink = document.getElementById('nav-workflow-auto');
        const fractionalLink = document.getElementById('nav-fractional');
        
        if (systemsArchLink) {
            systemsArchLink.href = 'systems-architecture.html';
        }
        
        if (talentCapLink) {
            talentCapLink.href = 'talent-capability.html';
        }
        
        if (workflowAutoLink) {
            workflowAutoLink.href = 'workflow-automation.html';
        }
        
        if (fractionalLink) {
            fractionalLink.href = 'fractional-services.html';
        }
        
        // Insights dropdown links
        const ourThinkingLink = document.getElementById('nav-our-thinking');
        const tagInActionLink = document.getElementById('nav-tag-in-action');
        
        if (ourThinkingLink) {
            ourThinkingLink.href = 'our-thinking.html';
        }
        
        if (tagInActionLink) {
            tagInActionLink.href = 'tag-in-action.html';
        }
        
        // About link
        const aboutLink = document.getElementById('nav-about');
        if (aboutLink) {
            aboutLink.href = 'about.html';
        }
    }
    
    /**
     * Setup desktop dropdown functionality
     */
    function setupDesktopDropdown() {
        // Desktop dropdowns use hover, no click needed
        // CSS handles the hover state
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
