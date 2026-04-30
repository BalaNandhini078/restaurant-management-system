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
        name: 'Appam ',
        image: 'Appam22.jpg',
        price: 35
    },
    {
        id: 2,
        name: 'Bonda',
        image: 'Bonda.jpg',
        price: 25
    },
    {
        id: 3,
        name: 'chappati',
        image: 'chappati.jpg',
        price: 35
    },
    {
        id: 4,
        name: 'nai dosai',
        image: 'dosai.jpg',
        price:  35
    },
    {
        id: 5,
        name: 'Idiyappam',
        image: 'Idiyappam.jpg ',
        price: 40
    },
    {
        id: 6,
        name: 'Idly',
        image: 'Idly2.jpg',
        price: 25
    },
	{
        id: 7,
        name: 'masaladhosai',
        image: 'masaladhosai.jpg',
        price: 40
    },
	{
        id: 8,
        name: 'puri',
        image: 'puri.jpg',
        price: 30
    },
	{
        id: 9,
        name: 'puttu',
        image: 'puttu.jpg',
        price: 45
    },
	{
        id: 10,
        name: 'rava dosa',
        image: 'rava-dosa-1.jpg',
        price: 45
    },
	{
        id: 11,
        name: 'ravaiidly',
        image: 'ravaiidly.jpg',
        price: 35
    },
	{
        id: 12,
        name: 'samai little millet idly',
        image: 'samai-idli-little-millet-idly.webp',
        price: 35
    },
	{
        id: 13,
        name: 'samiya',
        image: 'samiya.jpg',
        price: 30
    },
	{
        id: 14,
        name: 'Uttappam',
        image: 'Uttappam.webp',
        price: 40
    },
	{
        id: 15,
        name: 'rava upma',
        image: 'upma22.jpg',
        price: 35
    },
	{
        id: 16,
        name: 'vada sambar',
        image: 'vada-sambar-1a.jpeg',
        price: 25
    },
	{
        id: 17,
        name: 'venpongal',
        image: 'venpongal.jpg',
        price: 35
    }
	
];
let listCards  = [];
function initApp(){
    products.forEach((value, key) =>{
        let newDiv = document.createElement('div');
        newDiv.classList.add('item');
        newDiv.innerHTML = `
            <img src="breakfast/${value.image}">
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
                <div><img src="breakfast/${value.image}"/></div>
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