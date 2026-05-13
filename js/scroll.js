// ===============================
// SCROLL SUAVE
// ===============================

const links = document.querySelectorAll('a[href^="#"]');

links.forEach(link => {

    link.addEventListener('click', function(e){

        const target = document.querySelector(this.getAttribute('href'));

        if(target){

            e.preventDefault();

            target.scrollIntoView({
                behavior: 'smooth'
            });
        }

    });

});


// ===============================
// ANIMACIONES AL HACER SCROLL
// ===============================

const elements = document.querySelectorAll(
    '.card, .about-text, .contact-form, .contact-info, .hero-text, .hero-img'
);

const showOnScroll = () => {

    elements.forEach(el => {

        const windowHeight = window.innerHeight;

        const elementTop = el.getBoundingClientRect().top;

        const visible = 120;

        if(elementTop < windowHeight - visible){

            el.classList.add('show');
        }
    });
};

window.addEventListener('scroll', showOnScroll);

showOnScroll();


// ===============================
// HEADER EFECTO SCROLL
// ===============================

const header = document.querySelector('.header');

window.addEventListener('scroll', () => {

    if(window.scrollY > 50){

        header.classList.add('active');

    }else{

        header.classList.remove('active');
    }
});