const express = require("express");
const router = express.Router();

router.get("/store", (req, res) => {
  fetch("https://fakestoreapi.com/products")
    .then((response) => response.json())
    .then((json) => {
      console.log(json);
      json.forEach((product) => {
        let template = document.querySelector(".card-template");
        let clone = template.content.cloneNode(true);
        clone.querySelector(".product-image").innerHTML =
          `<img src="${product.image}" alt="${product.title}" style="width: 100px; heigth: 100px;" />`;
        clone.querySelector(".product-title").textContent = product.title;
        clone.querySelector(".product-price").textContent = `$${product.price}`;
        clone.querySelector(".product-description").textContent =
          product.description;
        document.getElementById("card-list").appendChild(clone);
      });
    });
  document.getElementById("dropdown").addEventListener("click", () => {
    const menu = document.getElementById("dropdown-menu");
    menu.style.display = menu.style.display === "none" ? "block" : "none";
  });
});

module.exports = router;
