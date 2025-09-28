//Shopping cart function
document.addEventListener('DOMContentLoaded', function() {
    let cart = [];
    const cartBtn = document.querySelector('.cart-btn');
    const cartPopup = document.querySelector('.cart-popup');
    const cartCount = document.querySelector('.cart-count');
    const cartItems = document.querySelector('.cart-items');
    const cartTotal = document.querySelector('.cart-total span:last-child');
    
    // Switch between showing and hiding the shopping cart.
    cartBtn.addEventListener('click', function() {
                cartPopup.classList.toggle('active');
            });
    
    // Add the product to the shopping cart
    document.querySelectorAll('.btn-cart').forEach(button => {
        button.addEventListener('click', function() {
            const id = this.dataset.id;
            const name = this.dataset.name;
            const price = parseFloat(this.dataset.price);
            const image = this.dataset.image; // Image URL
            // Check if the product is already in the shopping cart
            const existingItem = cart.find(item => item.id === id);
            
            if (existingItem) {
                existingItem.quantity += 1;
            } else {
                cart.push({
                    id,
                    name,
                    price,
                    image,
                    quantity: 1
                });
            }
            
            updateCart();
            
            // Display prompt message
            showMessage(`Added to ${name} shopping cart`);
        });
    });
    
    //Update shopping cart display
    function updateCart() {
        // Update cart number
        const totalItems = cart.reduce((total, item) => total + item.quantity, 0);
        cartCount.textContent = totalItems;
        
        //Empty cart items are displayed
        cartItems.innerHTML = '';
        
        // Calculate the total price
        let total = 0;
        
        // Add each item to the shopping cart
        cart.forEach(item => {
            const itemTotal = item.price * item.quantity;
            total += itemTotal;
            
            if (cartItems) {
                const cartItem = document.createElement('div');
                cartItem.className = 'cart-item';
                cartItem.innerHTML = `
                    <div class="cart-item-img">
                        <img src="${item.image}" alt="${item.name}">
                    </div>
                    <div class="cart-item-info">
                        <div class="cart-item-title">${item.name}</div>
                        <div class="cart-item-price">$${item.price.toFixed(2)} x ${item.quantity}</div>
                    </div>
                     <button class="remove-item" data-id="${item.id}">&times;</button>
                `;
                
               // Add and remove product functionality
                cartItem.querySelector('.remove-item').addEventListener('click', function() {
                    const itemId = this.dataset.id;
                    cart = cart.filter(item => item.id !== itemId);
                    updateCart();
                    showMessage('Item removed from cart');
                });
                
                cartItems.appendChild(cartItem);
            }
        });
        
        // Updated total price
       cartTotal.textContent = `$${total.toFixed(2)}`;
    }
    
    // Display a prompt message
    function showMessage(msg) {
        const message = document.createElement('div');
        message.textContent = msg;
        message.style.position = 'fixed';
        message.style.bottom = '20px';
        message.style.left = '50%';
        message.style.transform = 'translateX(-50%)';
        message.style.backgroundColor = '#ff66a3';
        message.style.color = 'white';
        message.style.padding = '10px 20px';
        message.style.borderRadius = '25px';
        message.style.boxShadow = '0 3px 10px rgba(0,0,0,0.2)';
        message.style.zIndex = '1000';
        
        document.body.appendChild(message);
        
        // It disappeared in 3 seconds
        setTimeout(() => {
                    message.style.opacity = '0';
                    message.style.transition = 'opacity 0.5s ease';
                    setTimeout(() => document.body.removeChild(message), 500);
                }, 3000);
            }
    
    // Product screening function
    const filterButtons = document.querySelectorAll('.filter-btn');
    const productCards = document.querySelectorAll('.product-card');
    
  
        filterButtons.forEach(button => {
            button.addEventListener('click', function() {
                // Remove the active class for all buttons
                filterButtons.forEach(btn => btn.classList.remove('active'));
                
                // Adds the active class to the currently clicked button
                this.classList.add('active');
                
                const filter = this.dataset.filter;
                
                // Screening products
                productCards.forEach(card => {
                    if (filter === 'all' || card.dataset.category === filter) {
                        card.style.display = 'block';
                    } else {
                        card.style.display = 'none';
                    }
                });
            });
        });
    
    //Picture carousel function
    const slides = document.querySelectorAll('.slide');
    const dots = document.querySelectorAll('.slider-dot');
        let currentSlide = 0;
        
        function showSlide(n) {
            slides.forEach(slide => slide.classList.remove('active'));
            dots.forEach(dot => dot.classList.remove('active'));
            
            slides[n].classList.add('active');
            dots[n].classList.add('active');
        }
        
        // Click the navigation point to switch the slide
        dots.forEach((dot, index) => {
            dot.addEventListener('click', function() {
                currentSlide = index;
                showSlide(currentSlide);
            });
        });
        
        // Autoplay
        setInterval(() => {
            currentSlide = (currentSlide + 1) % slides.length;
            showSlide(currentSlide);
        }, 5000);
    
});