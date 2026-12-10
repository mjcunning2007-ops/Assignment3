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
            select.add(new Option(`${product.name} (${price})`, index))
        })
        select.value = previous
    })
}

function addProduct() {
    const name = $("new_name").value.trim();

    if (!name) {
        return
    }

    if (products.some((p) => p.name.toLowerCase() === name.toLowerCase())) {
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

    if (index === "") {
        return
    } 
    if(!Number.isFinite(price) || price <= 0){
        return
    }

    products[index].price = price;
    renderproducts();
    $("price").value = ""
}

function newTransaction() {
    cart = []
    paid = false
    $("unit").value = ""
    $("checkout_select").value = ""
    $("reciptmain").replaceChildren()
}

function addToCart() {
    const index = $("checkout_select").value
    const units = Number($("unit").value)

    if (paid || index === "") {
        return
    }

    const {name,price} = products[index]

    if (price === null || !Number.isInteger(units) || units <= 0 || units > 9){
        return  
    }

    const item = cart.find((i) => i.name === name && i.price === price)
    
        if (item) {
            item.units += units
        } else {
            cart.push({name, price, units})
        }

        $("unit").value = ""
}

function addRow(parent, values, cellType = "td"){
    const row = parent.insertRow()
    values.forEach((value) =>{
        const cell = document.createElement(cellType)
        cell.textContent = value
        row.appendChild(cell)

    })
    return row
}

function pay(){

if (paid || cart.length === 0) {
        return
    }

    const amount = (cents) => (cents / 100).toFixed(2)
    const now = new Date()

    const date = now.toLocaleDateString()
    const time = now.toLocaleDateString()

    const table = document.createElement("table")
    const body = table.createTBody()

    // a row that stretches across all 4 columns
    const fullRow = (text) => {
        const row = addRow(body, [text])
        row.cells[0].colSpan = 4
        row.className = "full"
    }

    fullRow("Date: " + date)
    fullRow("Time: " + time)

    addRow(body, ["Product", "$/unit", "Unit(s)", "Price"], "th")

    let subtotal = 0
    
    cart.forEach(({name, price, units}) => {
        const total = price * units
        subtotal += total
        addRow(body, [name, amount(price), units, amount(total)])
    })

    const tax = Math.round(subtotal * Tax_Rate)

    fullRow("Sub-total: " + amount(subtotal))
    fullRow("Tax (5%): " + amount(tax))
    fullRow("Grand Total: " + amount(subtotal + tax))

    $("reciptmain").replaceChildren(table)
    paid = true
}   

$("add_product").addEventListener("click", addProduct);
$("set_price").addEventListener("click", setPrice);
$("new_transaction").addEventListener("click", newTransaction);
$("add_to_cart").addEventListener("click", addToCart);
$("pay").addEventListener("click", pay);

renderproducts();