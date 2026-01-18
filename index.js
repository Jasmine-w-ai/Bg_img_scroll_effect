
const bgImageElement = document.getElementById("bg_image");

window.addEventListener("scroll", () => {
    updateImage()
})

function updateImage(){
    bgImageElement.style.opacity = 1 - window.pageYOffset / 900;
    bgImageElement.style.backgroundSize = 160 - window.pageYOffset / 12 + "%";
    console.log(160 - window.pageYOffset / 12 + "%")

}






