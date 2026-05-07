const images = [
    "images/image1.jpg",
    "images/image2.jpg",
    "images/image3.jpg",
    "images/image4.jpg"
];

let index = 0;
const slider = document.getElementById("slider");

function changeImage() {
    index++;

    if (index >= images.length) {
        index = 0;
    }

    slider.src = images[index];
}

setInterval(changeImage, 3000);