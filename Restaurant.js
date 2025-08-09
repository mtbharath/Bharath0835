//toggle menu bar

let menuList=document.getElementById("menuList")
menuList.style.maxHeight="0px";

function toggleMenu() {
    if(menuList.style.maxHeight=="0px")
    {
        menuList.style.maxHeight="300px";
    }
    else{
        menuList.style.maxHeight="0px";
    }
}

//food menu

let iconCart=document.querySelector(".icon-cart");
let closeCart=document.querySelector(".close");
let body=document.querySelector("body");
let listProductHTML=document.querySelector(".listProduct");
let listCartHTML=document.querySelector(".listCart");
let iconCartSpan=document.querySelector(".icon-cart span")

let listProducts=[];
let carts=[];

iconCart.addEventListener("click",()=>{
    body.classList.toggle("showCart")
})
closeCart.addEventListener("click",()=>{
    body.classList.toggle("showCart")
})

const addDataToHTML=()=>{
    listProductHTML.innerHTML="";
    if(listProducts.length>0){
        listProducts.forEach(product=>{
            let newProduct=document.createElement('div');
            newProduct.classList.add("item");
            newProduct.dataset.id=product.id;
            newProduct.innerHTML=`
            <img src="${product.image}" alt=""><br><br>
                    <h2>${product.name}</h2>
                    <div class="price">₹${product.price}</div>
                    <button class="addCart">Place Your Order</button>`;
                    listProductHTML.appendChild(newProduct);
        })
    }
}
listProductHTML.addEventListener("click",(event)=>{
    let positionClick=event.target;
    if(positionClick.classList.contains("addCart")){
        let product_id=positionClick.parentElement.dataset.id;
        placeYourOrder(product_id);
    }
})

const placeYourOrder=(product_id)=>{
    let positionThisProductInCart=carts.findIndex((value)=>value.product_id == product_id);
if(carts.length<=0){
    carts=[{
        product_id:product_id,
        quantity:1
    }]
}else if(positionThisProductInCart < 0){
carts.push({
    product_id: product_id,
    quantity:1
});
}else{
    carts[positionThisProductInCart].quantity=carts[positionThisProductInCart].quantity+1;
}
addCartToHTML();
addCartToMemory();
}
const addCartToMemory=()=>{
     localStorage.setItem("cart",json.stringify(carts));
}
const addCartToHTML=()=>{
    listCartHTML.innerHTML="";
    let totalQuantity=0;
    if(carts.length>0){
        carts.forEach(cart=>{
            totalQuantity=totalQuantity + cart.quantity;
            let newCart=document.createElement('div');
            newCart.classList.add('item');
            let positionProduct=listProducts.findIndex((value)=> value.id==cart.product_id);
            let info=listProducts[positionProduct];
            newCart.innerHTML=`
            <div class="items">
                    <div class="image"><img src="${info.image}" alt=""></div>
                    <div class="name">${info.name}</div>
                </div>
                <div class="totalPrice">${info.price * cart.quantity }</div>
                <div class="quantity">
                    <span class="minus"><</span>
                    <span>${cart.quantity}</span>
                    <span class="plus">></span>
                </div>`;
                listCartHTML.appendChild(newCart);
        })
    }
    iconCartSpan.innerText=totalQuantity;
}
const initapp=()=>{
    //get data from json
    fetch("product.json")
    .then(response=>response.json())
    .then(data=>{
        listProducts=data;
        addDataToHTML();

    //get cart from memory
    if(localStorage.getItem("cart")){
        carts=json.parse(localStorage.getItem("cart"));
        addCartToHTML();
    }
    })
}
initapp();