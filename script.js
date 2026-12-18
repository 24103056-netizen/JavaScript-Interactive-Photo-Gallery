
function upDate(PreviewPic) {
    console.log("Mouse over event triggered!");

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
