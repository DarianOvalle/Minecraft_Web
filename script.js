// Funcionalidad de búsqueda
const searchInput = document.getElementById('searchInput');
const cards = document.querySelectorAll('.card');

searchInput.addEventListener('input', function(e) {
    const searchTerm = e.target.value.toLowerCase();
    
    cards.forEach(card => {
        const cardText = card.textContent.toLowerCase();
        const cardTitle = card.querySelector('h4').textContent.toLowerCase();
        
        if (cardText.includes(searchTerm) || cardTitle.includes(searchTerm)) {
            card.style.display = 'block';
            if (searchTerm.length > 0) {
                card.classList.add('highlight');
            } else {
                card.classList.remove('highlight');
            }
        } else {
            card.style.display = 'none';
            card.classList.remove('highlight');
        }
    });
});

// Smooth scroll para navegación
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Efecto de hover mejorado para cards
cards.forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-10px) scale(1.02)';
    });
    
    card.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0) scale(1)';
    });
});

// Navegación activa en scroll
const sections = document.querySelectorAll('section');
const navLinks = document.querySelectorAll('.nav-link');

window.addEventListener('scroll', () => {
    let current = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        
        if (pageYOffset >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').includes(current)) {
            link.classList.add('active');
        }
    });
});

// Animación de entrada para cards
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

cards.forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(20px)';
    card.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    observer.observe(card);
});

// Contador de cards por sección
const updateCardCount = () => {
    const sections = document.querySelectorAll('.section');
    sections.forEach(section => {
        const visibleCards = section.querySelectorAll('.card:not([style*="display: none"])');
        const totalCards = section.querySelectorAll('.card');
        
        // Opcional: mostrar contador si se desea
        // console.log(`Sección ${section.id}: ${visibleCards.length}/${totalCards.length} cards visibles`);
    });
};

searchInput.addEventListener('input', updateCardCount);

// Funcionalidad de copiar al portapapeles (opcional para detalles)
document.querySelectorAll('.card-details li').forEach(item => {
    item.style.cursor = 'pointer';
    item.title = 'Click para copiar';
    
    item.addEventListener('click', function() {
        const text = this.textContent.replace('•', '').trim();
        navigator.clipboard.writeText(text).then(() => {
            const originalText = this.textContent;
            this.textContent = '✓ Copiado';
            this.style.color = '#2c5f2d';
            this.style.fontWeight = 'bold';
            
            setTimeout(() => {
                this.textContent = originalText;
                this.style.color = '';
                this.style.fontWeight = '';
            }, 1000);
        });
    });
});

// Tema claro/oscuro (opcional)
const toggleTheme = () => {
    document.body.classList.toggle('dark-theme');
};

// Agregar botón de scroll to top
const scrollTopBtn = document.createElement('button');
scrollTopBtn.innerHTML = '↑';
scrollTopBtn.className = 'scroll-top-btn';
scrollTopBtn.style.cssText = `
    position: fixed;
    bottom: 30px;
    right: 30px;
    width: 50px;
    height: 50px;
    border-radius: 50%;
    background: linear-gradient(135deg, #2c5f2d, #97bc62);
    color: white;
    border: none;
    font-size: 24px;
    cursor: pointer;
    box-shadow: 0 4px 6px rgba(0,0,0,0.3);
    display: none;
    z-index: 1000;
    transition: all 0.3s ease;
`;

document.body.appendChild(scrollTopBtn);

window.addEventListener('scroll', () => {
    if (window.pageYOffset > 300) {
        scrollTopBtn.style.display = 'block';
    } else {
        scrollTopBtn.style.display = 'none';
    }
});

scrollTopBtn.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

scrollTopBtn.addEventListener('mouseenter', function() {
    this.style.transform = 'scale(1.1)';
});

scrollTopBtn.addEventListener('mouseleave', function() {
    this.style.transform = 'scale(1)';
});

// Estadísticas rápidas
const showStats = () => {
    const totalMobs = document.querySelectorAll('#mobs .card').length;
    const totalStructures = document.querySelectorAll('#estructuras .card').length;
    const totalItems = document.querySelectorAll('#items .card').length;
    const totalBiomes = document.querySelectorAll('#biomas .card').length;
    
    console.log(`📊 Estadísticas de Minecraft Wiki:`);
    console.log(`   Mobs: ${totalMobs}`);
    console.log(`   Estructuras: ${totalStructures}`);
    console.log(`   Items: ${totalItems}`);
    console.log(`   Biomas: ${totalBiomes}`);
    console.log(`   Total: ${totalMobs + totalStructures + totalItems + totalBiomes} elementos`);
};

// Mostrar estadísticas al cargar
console.log('🎮 Minecraft Wiki cargada exitosamente');
showStats();
