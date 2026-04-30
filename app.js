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
        name: 'Chicken Biriyani ',
        image: 'chicken biryani.jpg',
        price: 120
    },
    {
        id: 2,
        name: 'friedrice',
        image: 'friedrice.jpg',
        price: 100
    },
    {
        id: 3,
        name: 'Briyani',
        image: 'Briyani.jpg',
        price: 110
    },
    {
        id: 4,
        name: 'paneerbiriyani',
        image: 'paneerbiriyani.jpg',
        price:  100
    },
    {
        id: 5,
        name: 'pulaw',
        image: 'pulaw.jpg ',
        price: 90
    },
    {
        id: 6,
        name: 'simplechickenbiriyani',
        image: 'simplechickenbiriyani.jpg',
        price: 90
    },
	{
        id: 7,
        name: 'Curdrice',
        image: 'Curdrice.jpg',
        price: 40
    },
	{
        id: 8,
        name: 'HyderabadiChickenBiryani',
        image: 'HyderabadiChickenBiryani.jpg',
        price: 90
    },
	{
        id: 9,
        name: 'lampbiriyani',
        image: 'lampbiriyani.jpg',
        price: 130
    },
	{
        id: 10,
        name: 'fullmeals',
        image: 'fullmeals.jpg',
        price: 100
    },
	{
        id: 11,
        name: 'chickengravy',
        image: 'chickengravy.webp',
        price: 35
    },
	{
        id: 12,
        name: 'egggravy',
        image: 'egggravy.webp',
        price: 35
    },
	{
        id: 13,
        name: 'FishFry',
        image: 'FishFry.jpg',
        price: 60
    },
	{
        id: 14,
        name: 'Spacial pulaw',
        image: 'pulaw.jpg',
        price: 90
    },
	{
        id: 15,
        name: 'Lemon rice',
        image: 'Lemon_rice.webp',
        price: 35
    },
	{
        id: 16,
        name: 'mushroombriyani',
        image: 'mushroombriyani.jpg',
        price: 90
    },
	{
        id: 17,
        name: 'paneerbiriyani',
        image: 'paneerbiriyani.jpg',
        price: 90
    },
	{
        id: 18,
        name: 'pulav',
        image: 'PULAV.jpg',
        price: 90
    },
	{
        id: 19,
        name: 'pulihora',
        image: 'pulihora.jpg',
        price: 35
    },
	{
        id: 20,
        name: 'sambar',
        image: 'sambar.jpg',
        price: 35
    },
	{
        id: 21,
        name: 'tomotorice',
        image: 'tomotorice.jpg',
        price: 35
    },
	{
        id: 22,
        name: 'vegbriyani',
        image: 'vegbriyani.jpg',
        price: 90
    },
	{
        id: 23,
        name: 'South indian egg roast',
        image: 'South indian egg roast.jpg',
        price: 45
    }
];
let listCards  = [];
function initApp(){
    products.forEach((value, key) =>{
        let newDiv = document.createElement('div');
        newDiv.classList.add('item');
        newDiv.innerHTML = `
            <img src="lunchn/${value.image}">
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
                <div><img src="lunchn/${value.image}"/></div>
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