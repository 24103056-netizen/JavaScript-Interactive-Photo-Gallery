

function upDate(PreviewPic) {

    console.log("Image preview event triggered!");

    console.log("Alt text:", PreviewPic.alt);

    console.log("Image source:", PreviewPic.src);

    document.getElementById("image").innerHTML = PreviewPic.alt;

    document.getElementById("image").style.backgroundImage =
        "url('" + PreviewPic.src + "')";
}


function undo() {

    document.getElementById("image").style.backgroundImage = "url('')";

    document.getElementById("image").innerHTML =
        "Hover over an image below to display here.";

}


function addTabFocus() {

    console.log("Page loaded successfully!");

    let images = document.querySelectorAll(".gallery img");

    for (let i = 0; i < images.length; i++) {

        images[i].setAttribute("tabindex", "0");

        console.log("Tabindex added to image", i + 1);

    }

}


window.addEventListener("load", addTabFocus);
