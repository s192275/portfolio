// Sayfa kaydırıldıkça elementlerin yumuşakça belirmesi (Scroll Reveal)
document.addEventListener('DOMContentLoaded', () => {
    
    // Animasyon için bir Intersection Observer oluşturuyoruz
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15 // Elementin %15'i göründüğünde tetikle
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target); // Bir kere çalıştıktan sonra takibi bırak
            }
        });
    }, observerOptions);

    // Animasyon uygulanacak tüm section, card ve resimleri seçelim
    const elementsToAnimate = document.querySelectorAll('.skill-card, .project-info, .project-img, .about-text, .about-img');
    
    // CSS'te initial state'i ayarlamak için ufak bir stil ekleyelim
    elementsToAnimate.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
        observer.observe(el);
    });
});

// CSS dosyasına dokunmadan JS üzerinden 'visible' class'ını tanımlayalım
const style = document.createElement('style');
style.innerHTML = `
    .visible {
        opacity: 1 !important;
        transform: translateY(0) !important;
    }
`;
document.head.appendChild(style);