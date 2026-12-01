window.addEventListener("scroll", () => {
    const header = document.querySelector("header");

    if (window.scrollY > 50) {
        header.style.boxShadow = "0 5px 15px rgba(0,0,0,0.15)";
    } else {
        header.style.boxShadow = "0 2px 10px rgba(0,0,0,0.08)";
    }
});

// Simple button animation
const buttons = document.querySelectorAll(".btn, .btn2");

buttons.forEach(button => {
    button.addEventListener("mouseenter", () => {
        button.style.transform = "scale(1.05)";
    });

    button.addEventListener("mouseleave", () => {
        button.style.transform = "scale(1)";
    });
});
function checkStatus() {

    const status = document.getElementById("status").value;

    let message;

    switch (status) {

        case "received":
            message = "🍩 We received your order!";
            break;

        case "preparing":
            message = "👨‍🍳 Your mini donuts are being prepared.";
            break;

        case "ready":
            message = "📦 Your order is ready for pickup!";
            break;

        case "delivered":
            message = "🚚 Your order has been delivered. Enjoy!";
            break;

        default:
            message = "Unknown order status.";
    }

    document.getElementById("statusMessage").textContent = message;
}
function calculateDiscount() {


    const itemPrice = Number(document.getElementById("product").value);
    
    let customerType = document.getElementById("customerType").value;

    let discountPercent;

    switch(customerType){

        case "student":
            discountPercent = 10;
            break;

        case "senior":
        case "pwd":
            discountPercent = 20;
            break;

        default:
            discountPercent = 0;
    }

    let finalPrice = itemPrice - (itemPrice * discountPercent / 100);

    document.getElementById("finalPrice").innerHTML =
        "Final Price: ₱" + finalPrice;

    if(finalPrice >= 400){

        document.getElementById("delivery").innerHTML =
        "🚚 Free Delivery";

    }else{

        document.getElementById("delivery").innerHTML =
        "🚚 Delivery Fee: ₱50";

    }

}
