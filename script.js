const products = [
  { name: "Phone", price: 12000, rating: 4.5, category: "Electronics" },
  { name: "Laptop", price: 55000, rating: 4.8, category: "Electronics" },
  { name: "Headphones", price: 2000, rating: 4.1, category: "Electronics" },
  { name: "Mouse", price: 700, rating: 4.2, category: "Electronics" },
  { name: "Keyboard", price: 1200, rating: 4.3, category: "Electronics" },

  { name: "T-Shirt", price: 800, rating: 4.0, category: "Clothing" },
  { name: "Jeans", price: 1800, rating: 4.3, category: "Clothing" },
  { name: "Jacket", price: 3500, rating: 4.6, category: "Clothing" },
  { name: "Shoes", price: 2200, rating: 4.4, category: "Clothing" },
  { name: "Cap", price: 300, rating: 3.8, category: "Clothing" },

  { name: "Novel", price: 400, rating: 4.2, category: "Books" },
  { name: "Notebook", price: 150, rating: 3.9, category: "Books" },
  { name: "Cookbook", price: 600, rating: 4.4, category: "Books" },
  { name: "Story Book", price: 350, rating: 4.1, category: "Books" },
  { name: "Guide Book", price: 500, rating: 4.0, category: "Books" },

  { name: "Lamp", price: 900, rating: 4.1, category: "Home" },
  { name: "Chair", price: 2500, rating: 4.0, category: "Home" },
  { name: "Table", price: 4500, rating: 4.5, category: "Home" },
  { name: "Wall Clock", price: 1100, rating: 4.2, category: "Home" },
  { name: "Fan", price: 3200, rating: 4.3, category: "Home" }
];

function renderProducts(list) {
  const container = document.getElementById("productList");
  container.innerHTML = "";

  list.forEach(function(p) {
    const div = document.createElement("div");
    div.className = "card";
    div.innerHTML = `
      <h4>${p.name}</h4>
      <p>Price: ₹${p.price}</p>
      <p>Rating: ${p.rating}</p>
      <p>Category: ${p.category}</p>
    `;
    container.appendChild(div);
  });
}

function applySortFilter() {
  let list = [...products];

  const sort = document.getElementById("sortSelect").value;
  const category = document.getElementById("categorySelect").value;

  if (category !== "all") {
    list = list.filter(function(p) {
      return p.category === category;
    });
  }

  if (sort === "price-asc") list.sort((a,b) => a.price - b.price);
  if (sort === "price-desc") list.sort((a,b) => b.price - a.price);
  if (sort === "name-asc") list.sort((a,b) => a.name.localeCompare(b.name));
  if (sort === "name-desc") list.sort((a,b) => b.name.localeCompare(a.name));
  if (sort === "rating-asc") list.sort((a,b) => a.rating - b.rating);
  if (sort === "rating-desc") list.sort((a,b) => b.rating - a.rating);

  renderProducts(list);
}

renderProducts(products);
