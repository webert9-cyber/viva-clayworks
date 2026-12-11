
document.addEventListener("DOMContentLoaded", function() {

    const carousel = document.querySelector(".carousel");
    const viewport = document.querySelector(".carousel-viewport");
    const products = document.querySelectorAll(".carousel .col-lg-3");

    const previousButton = document.querySelector(".left-side-arrow");
    const nextButton = document.querySelector(".right-side-arrow");

    let currentIndex = 0;

    const visibleProducts = 4;
    const totalProducts = products.length;

    const announcement = document.createElement("div");
    announcement.setAttribute("aria-live", "polite");
    announcement.setAttribute("aria-atomic", "true");
    announcement.classList.add("visually-hidden");

    viewport.parentElement.appendChild(announcement);

    function moveCarousel() {

        const productWidth = products[0].getBoundingClientRect().width;
        const movement = currentIndex * productWidth;

        carousel.style.transform = `translateX(-${movement}px)`;

        previousButton.disabled = currentIndex === 0;
        nextButton.disabled = currentIndex === totalProducts - visibleProducts;

        announcement.textContent = `Showing products ${currentIndex + 1} through ${currentIndex + visibleProducts} of ${totalProducts}.`;

    }

    nextButton.addEventListener("click", function() {

        if (currentIndex < totalProducts - visibleProducts) {
            currentIndex++;
            moveCarousel();
        }

    });

    previousButton.addEventListener("click", function() {

        if (currentIndex > 0) {
            currentIndex--;
            moveCarousel();
        }

    });

    window.addEventListener("resize", moveCarousel);

    moveCarousel();

});
