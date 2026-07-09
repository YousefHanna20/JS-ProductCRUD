
const productForm =document.forms['productForm'];
const productsTable = document.getElementById("productsTable");
let products=[];
if(localStorage.getItem("products")!=null){
    products = JSON.parse(localStorage.getItem("products"));
}
productForm.onsubmit = (e) =>{
    e.preventDefault();
    const product ={
        name: productForm.pname.value,
        category:productForm.pcategory.value,
        price:productForm.pprice.value,
        quantity:productForm.pquantity.value,
    };
    products.push(product);
    localStorage.setItem("products", JSON.stringify(products));
    displayProducts();
}
function displayProducts(){
    let rows =" ";
    for(let i=0; i< products.length;i++){
        rows +=`
        <tr>
          <td>${i+1}</td>
          <td>${products[i].name}</td>
          <td>${products[i].category}</td>
          <td>${products[i].price}</td>
          <td>${products[i].quantity}</td>
          <td><button onclick="deleteProduct(${i})" class="btn btn-danger btn-sm">Delete</button>
          </td>
        </tr>`;
    }
    productsTable.innerHTML = rows;
}
function deleteProduct(index){
    products.splice(index,1);
    localStorage.setItem("products",JSON.stringify(products));
    displayProducts();

}
displayProducts();