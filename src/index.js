import { addItem, calculateTotal, deleteItem, displayCart, removeItem } from "./services/cart.js";
import { createItem } from "./services/item.js";

const cart = [];

console.log("Welcome to the your Shopee Cart!");

const item1 = await createItem("Mochila", 109.99, 3);
const item2 = await createItem("Caderno", 9.99, 4);
const item3 = await createItem("Livro", 23.99, 2);

await addItem(cart,item1);
await addItem(cart,item2);

displayCart(cart);

await addItem(cart,item3);

displayCart(cart);

await removeItem(cart, item1);

displayCart(cart);

