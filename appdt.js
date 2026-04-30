let openShopping = document.querySelector('.shopping');
let closeShopping = document.querySelector('.closeShopping');
let list = document.querySelector('.list');
let listCard = document.querySelector('.listCard');
let body = document.querySelector('body');
let total = document.querySelector('.total');
let quantity = document.querySelector('.quantity');

openShopping.addEventListener('click', ()=>{
    body.classList.add('active');
})
closeShopping.addEventListener('click', ()=>{
    body.classList.remove('active');
})

let products = [
    {
        id: 1,
        name: 'Palkova ',
        image: '64.-Palkova.webp',
        price: 30
    },
    {
        id: 2,
        name: 'donut',
        image: 'donut.jpg',
        price: 25
    },
    {
        id: 3,
        name: 'DrdyfruitChukki',
        image: 'DrdyfruitChukki.webp',
        price: 40
    },
    {
        id: 4,
        name: 'gulap jamun',
        image: 'gulap jamun.webp',
        price:  30
    },
    {
        id: 5,
        name: 'halwa',
        image: 'halwa.webp',
        price: 35
    },
    {
        id: 6,
        name: 'kaseri',
        image: 'kaseri.webp',
        price: 35
    },
	{
        id: 7,
        name: 'kolukattai',
        image: 'kolukattai-image.webp',
        price: 40
    },
	{
        id: 8,
        name: 'Macaroons',
        image: 'Macaroons.webp',
        price: 40
    },
	{
        id: 9,
        name: 'milk coconut burfi',
        image: 'milk-coconut-burfi.webp',
        price: 35
    },
	{
        id: 10,
        name: 'molten cake',
        image: 'molten cake.webp',
        price: 40
    },
	{
        id: 11,
        name: 'NanaimoBars',
        image: 'NanaimoBars.jpg',
        price: 35
    },
	{
        id: 12,
        name: 'nice',
        image: 'nice.webp',
        price: 20
    },
	{
        id: 13,
        name: 'pani puri',
        image: 'pani puri.avif',
        price: 30
    },
	{
        id: 14,
        name: 'paniyaram',
        image: 'paniyaram.webp',
        price: 30
    },
	{
        id: 15,
        name: 'payasam',
        image: 'payasam.webp',
        price: 35
    },
	{
        id: 16,
        name: 'peach mango smoothie',
        image: 'peach-mango-smoothie-1641852758.jpg',
        price: 25
    },
	{
        id: 17,
        name: 'white cake',
        image: 'whitecake.webp',
        price: 35
    }
	
];
let listCards  = [];
function initApp(){
    products.forEach((value, key) =>{
        let newDiv = document.createElement('div');
        newDiv.classList.add('item');
        newDiv.innerHTML = `
            <img src="desserts/${value.image}">
            <div class="title" style="color:white; font-Size:25px;">${value.name}</div>
            <div class="price" style="color:white; font-Size:25px;">Rs.${value.price.toLocaleString()}/-</div>
            <button onclick="addToCard(${key})" style="border-radius: 12px; font-Size:20px;">Add To Card</button>`;
        list.appendChild(newDiv);
    })
}
initApp();
function addToCard(key){
    if(listCards[key] == null){
        // copy product form list to list card
        listCards[key] = JSON.parse(JSON.stringify(products[key]));
        listCards[key].quantity = 1;
    }
    reloadCard();
}
function reloadCard(){
    listCard.innerHTML = '';
    let count = 0;
    let totalPrice = 0;
    listCards.forEach((value, key)=>{
        totalPrice = totalPrice + value.price;
        count = count + value.quantity;
        if(value != null){
            let newDiv = document.createElement('li');
            newDiv.innerHTML = `
                <div><img src="desserts/${value.image}"/></div>
                <div>${value.name}</div>
                <div>Rs.${value.price.toLocaleString()}/-</div>
                <div>
                    <button onclick="changeQuantity(${key}, ${value.quantity - 1})">-</button>
                    <div class="count">${value.quantity}</div>
                    <button onclick="changeQuantity(${key}, ${value.quantity + 1})">+</button>
                </div>`;
                listCard.appendChild(newDiv);
        }
    })
    total.innerText = totalPrice.toLocaleString();
    quantity.innerText = count;
}
function changeQuantity(key, quantity){
    if(quantity == 0){
        delete listCards[key];
    }else{
        listCards[key].quantity = quantity;
        listCards[key].price = quantity * products[key].price;
    }
    reloadCard();
}