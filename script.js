<script>

let cartCount = 0;
let cartTotal = 0;

function addToCart(name, price) {
    cartCount++;
    cartTotal += price;

    document.getElementById("cartCount").textContent = cartCount;
    document.getElementById("cartTotal").textContent = cartTotal.toFixed(2);

    alert(name + " added to your cart!");
}

// NEWSLETTER
document.getElementById("newsletter").addEventListener("submit", function(event) {
    event.preventDefault();

    alert("Thank you for subscribing to Atleticos FC!");

    this.reset();
});

</script>