let count = 0;

function addToCart() {
  count++;
  document.getElementById("cart").innerText = count;
}

function filter(category) {
  let products = document.getElementsByClassName("product");

  for (let i = 0; i < products.length; i++) {
    if (category === "All" || products[i].classList.contains(category)) {
      products[i].style.display = "block";
    } else {
      products[i].style.display = "none";
    }
  }
}
