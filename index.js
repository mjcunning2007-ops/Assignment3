const Tax_Rate = 0.05

const products = [
    {name: "Grape", price:400},
    {name: "Orange", price:300},
    {name: "Pear", price:200},
]

let cart = [] 
let paid = false

const $ = (id) => document.getElementById(id)
const money = (cents) => "$" + (cents / 100).toFixed(2)

// 3x3 number grid on id="keypad"
for (let i = 1; i <= 9; i++) {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = i;
    button.addEventListener("click", () => ($("unit").value = i));
    $("keypad").appendChild(button)
}

function renderproducts() {
    ["admin_select", "checkout_select"].forEach((id) =>{
        const select = $(id);
        const previous = select.value;
        select.replaceChildren(new Option("Select a product",""))

        products.forEach((product, index) =>{
            const price = product.price === null ? "no price" : money(product.price)
            select.addEventListener(new Option(`${product.name} (${price})`, index))
        })
        select.value = previous
    })
}

function addProduct() {
    const name = $("new_name").value.trim();

    if (!name) {
        return
    }

    if (products.some((p) => p.name.tolowerCase() === name.tolowerCase())) {
        return
    }

    products.push({name, price: null})
    renderproducts()
    $("admin_select").value = products.length - 1
    $("new_name").value = ""
}

function setPrice() {
    const index = $("admin_select").value;
    const price = Math.round(Number($("price").value) * 100)

    products[index].price = price;
    renderproducts();
    $("price").value = ""
}

function newTransaction() {
    cart = []
    paid = false
    $("unit").value = ""
    $("checkout_select").value = ""
    $("recipt").replaceChildren()
}

function addToCart() {
    const index = $("checkout_Select").value
    const units = Number($("unit").value)

    const item = cart.find((i) => i.name === name && i.price === price)
    const inCart = cart
        .filter((i) => i.name === name)
        .reduce((sum, i) => sum + i.units, 0)
    
        if (item) {
            item.units += units
        }
        else {
            cart.push({name, price, units})
        }

        $("units").value = ""
}

function addrow(parent, values, cellType = "td"){
    const row = parent.insertRow()
    values.forEach((value) =>{
        const cell = document.createElement(celltype)
        cell.textContent = value
        row.appendChild(cell)

    })
    return row
}

