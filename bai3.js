const products = [
  { id: 1, name: "Bánh Chưng", price: 15000 },
  { id: 2, name: "Giò Lụa", price: 180000 }
];

const productList = document.getElementById("product-list");
const form = document.getElementById("product-form");
const nameInput = document.getElementById("product-name");
const priceInput = document.getElementById("product-price");

function renderProduct(product) {
  const li = document.createElement("li");
  li.setAttribute("class", "product-item");

  li.textContent = product.name + " - " + product.price + " VNĐ ";

  const deleteBtn = document.createElement("button");
  deleteBtn.setAttribute("class", "delete-btn");
  deleteBtn.textContent = "Xóa";

  li.appendChild(deleteBtn);
  productList.appendChild(li);
}

products.forEach(function(product) {
  renderProduct(product);
});

form.addEventListener("submit", function(event) {
  event.preventDefault();

  const name = nameInput.value.trim();
  const price = parseInt(priceInput.value);

  if (name === "" || isNaN(price) || price <= 0) {
    alert("Vui lòng nhập hợp lệ");
    return;
  }

  const newProduct = {
    id: products.length + 1,
    name: name,
    price: price
  };

  products.push(newProduct);
  renderProduct(newProduct);

  nameInput.value = "";
  priceInput.value = "";
});

productList.addEventListener("click", function(event) {
  if (event.target.classList.contains("delete-btn")) {
    if (confirm("Bạn có chắc muốn xóa sản phẩm này?")) {
      event.target.parentElement.remove();
    }
  }
});