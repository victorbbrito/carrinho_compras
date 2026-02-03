
export async function addItem(userCart, item) {
    userCart.push(item);
}

export async function calculateTotal(userCart) {
    console.log("Total Shopee Cart amount:");
    return userCart.reduce((total,item) => total + item.subtotal(), 0);
}

export async function deleteItem(userCart, itemName) {
    const index =  userCart.findIndex((item) => item.name === itemName);

    if (index !== -1){
        userCart.splice(index, 1);
    }
}

export async function removeItem(userCart, item) {
    const indexFound = userCart.findIndex((product) => product.name === item.name);

    if (indexFound === -1){
        console.log("Item not found.");
        return;
    }
    else{
        if(userCart[indexFound].quantity > 1){
            userCart[indexFound].quantity -= 1;
            userCart[indexFound].subtotal();
        }
        else{
            await deleteItem(userCart,userCart[indexFound].name);
        }
    }
}

export async function displayCart(userCart) {
    console.log("Shopee Cart list:")
    userCart.forEach((item,index) => {
        console.log(`${index + 1}. ${item.name} | ${item.quantity}x | ${item.price} | ${item.subtotal()}`)
    });
    
    console.log(await calculateTotal(userCart));
    console.log();

} 