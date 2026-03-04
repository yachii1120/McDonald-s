function computeTotal() {
    // 1. Kunin ang mga presyo (Base sa index.html)
    let price1 = 139; // 1pc. Chicken McDo with Rice
    let price2 = 129; // Crispy Chicken Fillet ala King with Rice
    let price3 = 159; // 1pc. Chicken McDo with McSpaghetti

    // 2. Kunin ang quantity mula sa input fields
    let qty1 = parseInt(document.getElementById("item1").value) || 0;
    let qty2 = parseInt(document.getElementById("item2").value) || 0;
    let qty3 = parseInt(document.getElementById("item3").value) || 0;

    let subtotal = (price1 * qty1) + (price2 * qty2) + (price3 * qty3);

    let isSenior = document.getElementById("isSenior").checked; 
    let discount = 0;

    if (isSenior) {
        discount = subtotal * 0.12; // 12% Discount
    }

    let finalTotal = subtotal - discount;

    document.getElementById("subtotal").innerText = "₱" + subtotal.toFixed(2);
    document.getElementById("discount").innerText = "₱" + discount.toFixed(2);
    document.getElementById("finalTotal").innerText = "₱" + finalTotal.toFixed(2);
}