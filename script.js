const orderContainer = document.getElementById('main-order-container');
const addItemBtn = document.getElementById('add-item-btn');
const totalDisplay = document.getElementById('total-val');
const cashInput = document.getElementById('cash-input');
const payBtn = document.getElementById('pay-btn');

let extraCount = 0;

// Function to add a new Choice/Quantity block
addItemBtn.addEventListener('click', () => {
    extraCount++;
    const newDiv = document.createElement('div');
    newDiv.className = 'order-group';
    
    newDiv.innerHTML = `
        <label>Extra Choice ${extraCount}</label>
        <select class="food-select">
            <option value="60">burger</option>
            <option value="50">fries</option>
            <option value="20">fishbol</option>
            <option value="25">kikiam</option>
        </select>
        <label>Quantity</label>
        <input type="number" class="food-qty" value="0">
    `;
    orderContainer.appendChild(newDiv);
});

// Calculate total whenever any input changes
document.addEventListener('input', (e) => {
    if (e.target.classList.contains('food-select') || e.target.classList.contains('food-qty')) {
        updateTotal();
    }
});

function updateTotal() {
    const prices = document.querySelectorAll('.food-select');
    const quantities = document.querySelectorAll('.food-qty');
    let grandTotal = 0;

    prices.forEach((item, index) => {
        const price = parseInt(item.value);
        const qty = parseInt(quantities[index].value) || 0;
        grandTotal += (price * qty);
    });

    totalDisplay.innerText = grandTotal;
}

// Pay functionality
payBtn.addEventListener('click', () => {
    const total = parseInt(totalDisplay.innerText);
    const cash = parseInt(cashInput.value);

    if (total === 0) {
        alert("Please order something first!");
        return;
    }

    if (isNaN(cash) || cash < total) {
        alert("Insufficient Cash!");
    } else {
        const change = cash - total;
        alert("Transaction Complete!\nTotal: " + total + "\nChange: " + change);
    }
});