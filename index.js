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

for (let i = 1; i <= 9; i++) {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = i;
    button.addEventListener("click", () => ($("unit").value = i));
    $("keypad").appendChild(button)
}