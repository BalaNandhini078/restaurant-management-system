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
        name: 'ChickenFriedrice ',
        image: 'ChickenFriedrice.webp',
        price: 80
    },
    {
        id: 2,
        name: 'dhosai',
        image: 'dhosai.webp',
        price: 25
    },
    {
        id: 3,
        name: 'eggrice',
        image: 'eggrice.webp',
        price: 80
    },
    {
        id: 4,
        name: 'mushroomrice',
        image: 'mushroomrice.avif',
        price:  80
    },
    {
        id: 5,
        name: ' Nul parotta',
        image: 'parotta2.jpg ',
        price: 35
    },
    {
        id: 6,
        name: 'Normal parotta',
        image: 'parotto.jpg',
        price: 35
    },
	{
        id: 7,
        name: 'pasta',
        image: 'pasta.jpg',
        price: 40
    },
	{
        id: 8,
        name: 'prawncurry',
        image: 'prawncurry.jpg',
        price: 50
    },
	{
        id: 9,
        name: 'puri',
        image: 'puri.avif',
        price: 35
    },
	{
        id: 10,
        name: 'ramen',
        image: 'ramen.webp',
        price: 70
    },
	{
        id: 11,
        name: 'Spaghetti with meatballs',
        image: 'Spaghetti_with_meatballs.jpg',
        price: 75
    },
	{
        id: 12,
        name: 'uppuma',
        image: 'uppuma.jpg',
        price: 35
    },
	{
        id: 13,
        name: 'Uttapam',
        image: 'Uttapam.jpg',
        price: 30
    },
	{
        id: 14,
        name: 'white rice with chicken',
        image: 'whiterice_withchicken.avif',
        price: 40
    },
	{
        id: 15,
        name: 'rava upma',
        image: 'uppuma.jpg',
        price: 35
    },
	{
        id: 16,
        name: 'chappati',
        image: 'chappati.jpg',
        price: 25
    },
	{
        id: 17,
        name: 'addai',
        image: 'addai.jpg',
        price: 35
    }
	
];
let listCards  = [];
function initApp(){
    products.forEach((value, key) =>{
        let newDiv = document.createElement('div');
        newDiv.classList.add('item');
        newDiv.innerHTML = `
            <img src="dinner/${value.image}">
            <div class="title" style="color:white; font-Size:25px;">${value.name}</div>
            <div class="price" style="color:white; font-Size:25px;">Rs.${value.price.toLocaleString()}/-</div>
            <button onclick="addToCard(${key})"  style="border-radius: 12px; font-Size:20px;">Add To Card</button>`;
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
                <div><img src="dinner/${value.image}"/></div>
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