document.addEventListener("DOMContentLoaded", function() {
    const addToCartButtons = document.querySelectorAll(".offer-btn");

    addToCartButtons.forEach(button => {
        button.addEventListener("click", function() {
            alert("Item added to cart!");
        });
    });
});
