import * as cartService from './services/cart.js';
import { createItem } from './services/item.js';

const myCart = [];
const myWishList = [];

console.log("Welcome to your Shopee cart");

const item1 = await createItem("HotWheels Ferrari", 20.88, 6);
const item2 = await createItem("Hotwheels lamborghini", 24.88, 1);

await cartService.addItem(myCart, item1);
// await cartService.addItem(myCart, item2);

await cartService.removeItem(myCart, item1);

// await cartService.addItem(myWishList, item2);

// await cartService.deleteItem(myCart, item1.name);

await cartService.displayCart(myCart)

await cartService.calculateTotal(myCart);