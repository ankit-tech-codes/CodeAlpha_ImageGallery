const galleryItems = Array.from(document.querySelectorAll(".gallery-item"));
const filterButtons = document.querySelectorAll(".filter-btn");

const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");
const lightboxCaption = document.getElementById("lightbox-caption");

const closeBtn = document.getElementById("close");
const nextBtn = document.getElementById("next");
const prevBtn = document.getElementById("prev");

let visibleItems = galleryItems;
let currentIndex = 0;


// ===============================
// FILTER BUTTONS
// ===============================

filterButtons.forEach((button) => {

    button.addEventListener("click", function () {

        const category = this.getAttribute("data-category");

        // Active button change
        filterButtons.forEach((btn) => {
            btn.classList.remove("active");
        });

        this.classList.add("active");

        // Filter images
        galleryItems.forEach((item) => {

            const itemCategory = item.getAttribute("data-category");

            if (category === "all" || itemCategory === category) {
                item.style.display = "block";
            } else {
                item.style.display = "none";
            }

        });

        // Update visible images
        visibleItems = galleryItems.filter((item) => {
            return item.style.display !== "none";
        });

    });

});


// ===============================
// OPEN LIGHTBOX
// ===============================

galleryItems.forEach((item) => {

    item.addEventListener("click", function () {

        visibleItems = galleryItems.filter((item) => {
            return item.style.display !== "none";
        });

        currentIndex = visibleItems.indexOf(this);

        showImage();

        lightbox.classList.add("show");

    });

});


// ===============================
// SHOW IMAGE
// ===============================

function showImage() {

    if (visibleItems.length === 0) {
        return;
    }

    const item = visibleItems[currentIndex];

    const image = item.querySelector("img");
    const caption = item.querySelector(".caption");

    lightboxImg.src = image.src;
    lightboxImg.alt = image.alt;
    lightboxCaption.textContent = caption.textContent;

}


// ===============================
// NEXT BUTTON
// ===============================

nextBtn.addEventListener("click", function () {

    currentIndex++;

    if (currentIndex >= visibleItems.length) {
        currentIndex = 0;
    }

    showImage();

});


// ===============================
// PREVIOUS BUTTON
// ===============================

prevBtn.addEventListener("click", function () {

    currentIndex--;

    if (currentIndex < 0) {
        currentIndex = visibleItems.length - 1;
    }

    showImage();

});


// ===============================
// CLOSE LIGHTBOX
// ===============================

closeBtn.addEventListener("click", function () {

    lightbox.classList.remove("show");

});


// ===============================
// CLICK OUTSIDE TO CLOSE
// ===============================

lightbox.addEventListener("click", function (event) {

    if (event.target === lightbox) {
        lightbox.classList.remove("show");
    }

});


// ===============================
// KEYBOARD CONTROLS
// ===============================

document.addEventListener("keydown", function (event) {

    if (!lightbox.classList.contains("show")) {
        return;
    }

    if (event.key === "ArrowRight") {
        nextBtn.click();
    }

    if (event.key === "ArrowLeft") {
        prevBtn.click();
    }

    if (event.key === "Escape") {
        closeBtn.click();
    }

});