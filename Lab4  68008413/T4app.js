const smallImgs = document.querySelectorAll(".gallery img");
const modal = document.querySelector(".modal");
const fullImg = document.querySelector(".full-image");

smallImgs.forEach(img => {
    img.addEventListener("click", () => {
        const imgNumber = img.getAttribute("alt");
        fullImg.src = `img/${imgNumber}.jpg`;
        modal.classList.add("open");
    });
});

modal.addEventListener("click", (e) => {
    if (e.target === modal) {
        modal.classList.remove("open");
    }
});