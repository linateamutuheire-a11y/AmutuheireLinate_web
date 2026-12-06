/*=====Mama Linate's Kitchen - Interactivity=====*/
/*--- Signature Feature 1: Daily Special Picker (Home Page)---*/
const spaecials = [
    { name: "Luwombo with groundnuts sauce", price: 15000 },
    { name: "Beef Pilau with kachumbari", price: 12000 },
    { name: "Matooke with chicken stew", price: 13000 },
    { name: "Fresh passion juice + Rolex", price: 8000 },
];
function pickSpecial() {
    const resultE1 = document.getElementById("specialResult");
    if (!resultE1) return;
    // Pick a random index from the special array
    const index = Math.floor(Math.random()* specials.length);
    const choice = specials[index];
    // if/else to tailor the message
    if (choice.price < 10000) {
        resultE1.textContent = `Today's special: ${choice.name} - only UGX ${choice.price.toLocaleString()}! Great student deal!`;

    } else {
        resultE1.textContent = `Today's special: ${choice.name} - UGX ${choice.price.toLocaleString()}. Come hungry!`;
    }
}
/*--- Signature Feature 2: Price Estimator (Menu page)---*/
const AVG_MEAL_COST = 12000; // average cost per person in UGX
function estimateCost() {
    const peopleE1 = document.getElementById("people");
    const resultE1 = document.getElementById("estimateResult");
    if (!peopleE1 // !resultE1) return;
        const people = parseInt(peopleE1.value, 10);
        // validation with if/else
            if (isNaN(people) // people < 1){
        resultE1.textContent = "Please enter a valid number of people (1 or more).";
        return;
    }
    let total = people * AVG_MEAL_COST;
    /*---Attach event listeners after the page loads  ---*/
    window.addEventListener("DOMContentLoaded", function (){
        const specialBtn = document.getElementById("specialBtn");
        if (specialBtn) specialBtn.addEventListener("click", pickSpecial);
        const estimateBtn = document.getElementById("estimateBtn");
        if (estimateBtn) estimateBtn.addEventListener("click", estimateCost);
});