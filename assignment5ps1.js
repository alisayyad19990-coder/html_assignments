const products = [
    {
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRW81G2rf7pFfdjETQG6ZXvKkGZemadNFuQqOqL-sLe0w&s",
        name: "LAMBORGHINI",
        category: "Cars",
        price: "₹9",
        rating: "⭐⭐⭐⭐⭐",
        description: "A Lamborghini Car."
    },
    {
        image: "https://bmw.scene7.com/is/image/BMW/g70_lci_ice_further_topics_bmw_service:3to2?fmt=webp-alpha&wid=2560&fit=constrain%2C1",
        name: "BMW 7 Series",
        category: "Cars",
        price: "₹9",
        rating: "⭐⭐⭐⭐⭐",
        description: "A bmw car."
    },
    {
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQlyYcDoe8exvgg5-yYS0iXkU5ccnIC-Dt1C8P1z2OC1g&s=10",
        name: "VOLVO",
        category: "Cars",
        price: "₹9",
        rating: "⭐⭐⭐⭐⭐",
        description: "A VOLVO Car."
    },
    {
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTFBbFrdlRt6N0Hmettaw_hyiAsCM4o5nQ0PI0MD2JKig&s=10",
        name: "ROLLS ROYCE",
        category: "CARS",
        price: "₹9",
        rating: "⭐⭐⭐⭐⭐",
        description: "A ROLLS ROYCE ."
    }
];

const container = document.getElementById("product-container");

products.forEach(function (product) {

    const card = document.createElement("div");
    card.className = "product-card";

    card.innerHTML = `
        <img src="${product.image}" alt="${product.name}">
        <h2>${product.name}</h2>
        <p><b>Category:</b> ${product.category}</p>
        <p class="price">${product.price}</p>
        <p class="rating">${product.rating}</p>
        <p>${product.description}</p>
        <button class="buy-btn">Buy Now</button>
    `;

    container.appendChild(card);
});

container.addEventListener("click", function (event) {
    if (event.target.classList.contains("buy-btn")) {
        const productName = event.target.parentElement.querySelector("h2").textContent;
        alert("You selected: " + productName);
    }
});
