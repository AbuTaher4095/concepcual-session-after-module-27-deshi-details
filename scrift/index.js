console.log(document)

function getElement(id){
    const element = document.getElementById(id);
    return element;
}
// delegation technique
getElement("products-box").addEventListener('click',function(e){
    if(e.target.className.includes("card-btn")){
        const cardButton = e.target;
 
        const productImg = cardButton.parentNode.parentNode.childNodes[1].childNodes[1].src;
        console.log(productImg)

        const productTitle =cardButton.parentNode.parentNode.children[1].children[1].innerText;
        console.log(productTitle);

        const productPrice = cardButton.parentNode.parentNode.children[1].children[2].children[0].innerText;
      

        const totalPrice = getElement("total-price").innerText;
        const currentTotal = Number(productPrice) + Number(totalPrice);
        getElement("total-price").innerText = currentTotal;


        const cardContainer = getElement("cart-container")

        const newCard = document.createElement("div");
        newCard.innerHTML = `
         <div class="m-5 bg-gray-200 rounded-xl flex justify-between p-4">
                  <img src="${productImg}" alt="" class="w-10">
                <div class="">
                  <h2 class="font-bold">${productTitle}</h2>
                  <h2 class="font-bold">${productPrice} tk</h2>

                </div>
                </div>
        `
        cardContainer.append(newCard);


        // quntity 
        
    const quantity = getElement("total-quantity").innerText
    console.log(quantity)

    const currentQuantity = Number(quantity) + 1;
    getElement("total-quantity").innerText = currentQuantity;
    }
        
})

// traverse technique
// const cartBtns = document.getElementsByClassName("card-btn")
// console.log(cartBtns);

// for(let cardButton of cartBtns){
//     cardButton.addEventListener("click", function(){
//         const productImg = cardButton.parentNode.parentNode.childNodes[1].childNodes[1].src;
//         console.log(productImg)

//         const productTitle =cardButton.parentNode.parentNode.children[1].children[1].innerText;
//         console.log(productTitle);

//         const productPrice = cardButton.parentNode.parentNode.children[1].children[2].children[0].innerText;
      

//         const totalPrice = getElement("total-price").innerText;
//         const currentTotal = Number(productPrice) + Number(totalPrice);
//         getElement("total-price").innerText = currentTotal;


//         const cardContainer = getElement("cart-container")

//         const newCard = document.createElement("div");
//         newCard.innerHTML = `
//          <div class="m-5 bg-gray-200 rounded-xl flex justify-between p-4">
//                   <img src="${productImg}" alt="" class="w-10">
//                 <div class="">
//                   <h2 class="font-bold">${productTitle}</h2>
//                   <h2 class="font-bold">${productPrice} tk</h2>

//                 </div>
//                 </div>
//         `
//         cardContainer.append(newCard);


//         // quntity 
        
//     const quantity = getElement("total-quantity").innerText
//     console.log(quantity)

//     const currentQuantity = Number(quantity) + 1;
//     getElement("total-quantity").innerText = currentQuantity;

//     });

// }

document.getElementById("btn-clear").addEventListener("click", function(){
      const cardContainer = getElement("cart-container");
      cardContainer.innerHTML = "";
      getElement("total-quantity").innerText = 0;
      getElement("total-price").innerText = 0;
})



// traditional way
// document.getElementById("btn-card-1").addEventListener('click', function(){
//     const title = getElement("card-title-1").innerText;
//     const price = getElement("card-price-1").innerText;
//     console.log(title, price)
//     // total price ke doro
//     const totalPrice = getElement("total-price").innerText
//     // calculate koro
//     currentTotal = Number(price) + Number(totalPrice) ;
//     // price update koro
//     getElement("total-price").innerText = currentTotal.toFixed(2);
   

//     // cart container ke dhoro
//     const cartContainer = getElement("cart-container");
//     // ekta div banawo
//     const newCard = document.createElement("div");
//     newCard.innerHTML = ` 
    // <div class="m-5 bg-gray-200 rounded-xl flex justify-between p-4">
    //               <img src="./assets/kitchen-1.png" alt="" class="w-10">
    //             <div class="">
    //               <h2 class="font-bold">${title}</h2>
    //               <h2 class="font-bold">${price} tk</h2>

    //             </div>
    //             </div>
//                 `
//     // card container a jug korte hobe
//     cartContainer.append(newCard)
// })