const CartItems = document.querySelectorAll('.cart-item');
const itemCount = document.getElementById('itemCount');
const subtotalEl= document.getElementById('subtotal');
const totalEl= document.getElementById('total');
const cartItemsContainer = document.getElementById('cartItems');
const cartSummary = document.querySelector('.cart-summary');
const emptyCart = document.getElementById('emptyCart');



function updateCart()
{
    let totalItems  = 0 ; 
    let subtotal = 0  ; 


    const currentCartItems = document.querySelectorAll(".cart-item"); 

    currentCartItems.forEach(
        (item) => {
            const quantity = parseInt(item.querySelector(".quantity").textContent);
            const price  = parseFloat(item.querySelector(".price").textContent.replace("$" , ""));
            const itemtotal = quantity * price;
            item.querySelector(".item-total").textContent = `$${itemtotal.toFixed(2)}`;
            totalItems += quantity; 
            subtotal += itemtotal; 

        }
    );

    const shipping = 10.0 ; 
    const total = shipping  + subtotal; 

    const uniqueitems = document.querySelectorAll(".cart-item").length;

    if (uniqueitems === 0) {
    emptyCart.style.display = "flex" ; 
    cartItemsContainer.style.display = "none";
    cartSummary.style.display  = "none";
    }
    else
    {
    emptyCart.style.display = "none" ; 
    cartItemsContainer.style.display = "flex";
    cartSummary.style.display  = "block";
    }
    itemCount.textContent = `${uniqueitems} ${uniqueitems === 1 ? "item" : "items"}` ; 
    subtotalEl.textContent =  `$${subtotal.toFixed(2)}`; 
    totalEl.textContent = `$${total.toFixed(2)}`;
}

CartItems.forEach((item) => {
    const qtyBtns = item.querySelectorAll(".qty-btn");
    const quantityEl = item.querySelector(".quantity");
    const removeBtn  =item.querySelector(".remove-btn");

    qtyBtns.forEach((btn) => {
        btn.addEventListener("click" , () => {
            let qty = parseInt(quantityEl.textContent);
            if (btn.dataset.action === "increase" )
            {
                qty++;
                
            }
            else if (qty > 1)
            {
                qty--;
                
            }
            quantityEl.textContent = qty; 
            updateCart();
        });
    });

    removeBtn.addEventListener("click" , () => {
        item.remove();
        updateCart();
    });
    

});


