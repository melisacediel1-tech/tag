// Dropdown Handler - Maneja el dropdown de Services de forma robusta
document.addEventListener('DOMContentLoaded', function() {
    const dropdowns = document.querySelectorAll('.nav-links .dropdown');
    
    dropdowns.forEach(dropdown => {
        const button = dropdown.querySelector('.dropdown-btn');
        const menu = dropdown.querySelector('.dropdown-menu');
        
        if (!button || !menu) return;
        
        // Mostrar dropdown cuando se hace click en el botón
        button.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            
            // Cerrar otros dropdowns abiertos
            document.querySelectorAll('.nav-links .dropdown-menu').forEach(m => {
                if (m !== menu) {
                    m.style.display = 'none';
                }
            });
            
            // Toggle el dropdown actual
            menu.style.display = menu.style.display === 'block' ? 'none' : 'block';
        });
        
        // Mantener el dropdown abierto cuando el cursor está sobre él
        dropdown.addEventListener('mouseenter', function() {
            menu.style.display = 'block';
        });
        
        dropdown.addEventListener('mouseleave', function() {
            menu.style.display = 'none';
        });
        
        // Cerrar dropdown cuando se hace click en un enlace
        menu.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', function() {
                menu.style.display = 'none';
            });
        });
    });
    
    // Cerrar dropdown cuando se hace click fuera
    document.addEventListener('click', function(e) {
        if (!e.target.closest('.nav-links .dropdown')) {
            document.querySelectorAll('.nav-links .dropdown-menu').forEach(menu => {
                menu.style.display = 'none';
            });
        }
    });
});
