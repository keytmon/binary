document.addEventListener("DOMContentLoaded", function (){

    const navItems = document.querySelectorAll('.portfolio__filter-item');
    const portfolioItems = document.querySelectorAll('.portfolio__column');
    const input = document.querySelectorAll('.input');
    const button = document.querySelector('.contacts__form-btn');
    const background = document.querySelector('.parallax-bg');

    window.addEventListener('load', function () {
        baguetteBox.run('.gallery');
    })

    navItems.forEach(item =>  {

        item.addEventListener("click", () => {

            const filter = item.getAttribute('data-filter');
            let navItemActive = document.querySelector('.portfolio__filter-item.active');

            navItemActive.classList.remove('active');
            item.classList.add('active');

            portfolioItems.forEach(items => {

                if (filter === 'all') {
                    items.classList.remove('hidden');
                } else {
                    items.classList.contains(`f-${filter}`) ?
                        items.classList.remove('hidden') : items.classList.add('hidden');
                }
            })
        })
    })

    input.forEach(item =>  {

        item.addEventListener("invalid", (e) => {
            e.preventDefault();
        })

        button.addEventListener("click", () => {

            if (!item.checkValidity()) {
                item.classList.add('error');
            }
        })
    })

    window.addEventListener('scroll', function() {
        const scrolled = (0 - window.scrollY);
        background.style.transform = 'translate3d(0, ' + scrolled * 0.5 + 'px, 0)';
    });
})