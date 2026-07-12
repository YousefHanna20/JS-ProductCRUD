const params = new URLSearchParams(location.search);
const index = params.get('id');
const products = JSON.parse(localStorage.getItem('products'));
console.log(products[index]);
document.querySelector(".pname").textContent = products[index].name;
document.querySelector(".pcategory").textContent = products[index].category;
document.querySelector(".pprice").textContent = products[index].price;
document.querySelector(".pquantity").textContent = products[index].quantity;