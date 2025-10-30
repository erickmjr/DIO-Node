// which actions can my cart do

//CASOS DE USO
// -> adicionar item no carrinho
async function addItem(userCart, item) {
    userCart.push(item);
}

// -> deletar item no carrinho
async function deleteItem(userCart, name) {
    const index = userCart.findIndex((item) => item.name === name);

    if (index !== -1) {
        userCart.splice(index, 1);
    }
}

// remover um item -> diminui um item
async function removeItem(userCart, item) {
    //1. encontrar o indice do item
    const indexFound = userCart.findIndex((product) => product.name === item.name);

    //.2 Caso nao encontre o item
    if (indexFound === -1) {
        console.log("item nao encontrado");
        return;
    }

    //3. item > 1 subtrair um item
    if (userCart[indexFound].quantity > 1) {
        userCart[indexFound].quantity--;
        return;
    }

    //4. item = 1 deletar o item
    if (userCart[indexFound].quantity === 1) {
        deleteItem(userCart, userCart[indexFound].name);
        return;
    }
}

// -> calcular o total
async function calculateTotal(userCart) {
    console.log("SHOPEE Cart TOTAL IS:");
    const result = userCart.reduce((total, item) => total + item.subtotal(), 0);
    console.log(result);
}

async function displayCart(userCart) {
    console.log("Shopee cart list:");
    userCart.forEach((item, index) => {
        console.log(`${index+1}. ${item.name} - R$${item.price} | ${item.quantity}x | Subtotal: ${item.subtotal()}`);
    })
}

export {
    addItem,
    calculateTotal,
    removeItem,
    deleteItem,
    displayCart
}