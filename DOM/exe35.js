function changeImage() {
  const image = document.getElementById("myImage");

  const newUrl = prompt("Enter the new image URL:");
  const borderColor = prompt("Enter the border color (e.g., yellow, #ffff00):");
  const width = prompt("Enter the width of the image (in pixels):");
  const height = prompt("Enter the height of the image (in pixels):");
  const borderRadius = prompt("Enter the border radius (in pixels):");

  if (newUrl) {
    image.src = newUrl;
  }
  if (borderColor) {
    image.style.borderColor = borderColor;
  }
  if (width) {
    image.style.width = width + "px";
  }
  if (height) {
    image.style.height = height + "px";
  }
  if (borderRadius) {
    image.style.borderRadius = borderRadius + "px";
  }
}