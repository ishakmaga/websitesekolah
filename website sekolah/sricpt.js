const links = document.querySelectorAll('.nav-link');
const pages = document.querySelectorAll('.page');

links.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();  
        const target = link.getAttribute('href').substring(1); 

        pages.forEach(page => {
            page.classList.remove('active');
            if (page.id === target) {
                page.classList.add('active');
            }
        });

        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
});
