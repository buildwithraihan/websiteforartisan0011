document.addEventListener('DOMContentLoaded', function() {
            // Navigation tabs functionality
            const homeTab = document.getElementById('home-tab');
            const dashboardTab = document.getElementById('dashboard-tab');
            const cartTab = document.getElementById('cart-tab');
            const homeContent = document.getElementById('home');
            const dashboardContent = document.getElementById('dashboard');
            const cartContent = document.getElementById('cart');
            
            // Show home content by default
            showTab('home');
            
            homeTab.addEventListener('click', function(e) {
                e.preventDefault();
                showTab('home');
            });
            
            dashboardTab.addEventListener('click', function(e) {
                e.preventDefault();
                showTab('dashboard');
            });
            
            cartTab.addEventListener('click', function(e) {
                e.preventDefault();
                showTab('cart');
                updateCartDisplay();
            });
            
            function showTab(tabName) {
                // Hide all tabs
                homeContent.classList.remove('active');
                dashboardContent.classList.remove('active');
                cartContent.classList.remove('active');
                
                // Show selected tab
                document.getElementById(tabName).classList.add('active');
                
                // Update active tab styling
                homeTab.classList.remove('active');
                dashboardTab.classList.remove('active');
                cartTab.classList.remove('active');
                document.getElementById(tabName + '-tab').classList.add('active');
            }
            
            // AI Description Generator
            const generateBtn = document.getElementById('generate-btn');
            const productNameInput = document.getElementById('product-name');
            const productPriceInput = document.getElementById('product-price');
            const aiResult = document.getElementById('ai-result');
            
            generateBtn.addEventListener('click', function() {
                const name = productNameInput.value.trim();
                const price = productPriceInput.value.trim();
                
                if (name === '' || price === '') {
                    alert('Please enter both product name and price');
                    return;
                }
                
                // Simulate AI generation
                aiResult.textContent = `AI Generated: Beautiful handmade ${name}, crafted in India, available for ₹${price}. This exquisite piece showcases traditional craftsmanship with modern appeal. Each item is uniquely created by our skilled artisans, ensuring high quality and authentic design.`;
                aiResult.style.display = 'block';
            });
            
            // Shopping Cart Functionality
            const addToCartButtons = document.querySelectorAll('.add-to-cart');
            const cartCount = document.getElementById('cart-count');
            const cartItemsContainer = document.getElementById('cart-items');
            const cartTotalElement = document.getElementById('cart-total');
            const checkoutBtn = document.getElementById('checkout-btn');
            
            let cartItems = [];
            
            addToCartButtons.forEach(button => {
                button.addEventListener('click', function() {
                    const name = this.getAttribute('data-name');
                    const price = parseInt(this.getAttribute('data-price'));
                    
                    // Add item to cart
                    const existingItemIndex = cartItems.findIndex(item => item.name === name);
                    
                    if (existingItemIndex !== -1) {
                        cartItems[existingItemIndex].quantity += 1;
                    } else {
                        cartItems.push({
                            name: name,
                            price: price,
                            quantity: 1
                        });
                    }
                    
                    // Update cart count
                    updateCartCount();
                    
                    // Show notification
                    alert(`${name} has been added to your cart`);
                });
            });
            
            function updateCartCount() {
                const totalItems = cartItems.reduce((total, item) => total + item.quantity, 0);
                cartCount.textContent = totalItems;
            }
            
            function updateCartDisplay() {
                if (cartItems.length === 0) {
                    cartItemsContainer.innerHTML = '<p class="empty-cart">Your cart is empty</p>';
                    cartTotalElement.textContent = 'Total: ₹0';
                    return;
                }
                
                let html = '';
                let total = 0;
                
                cartItems.forEach(item => {
                    const itemTotal = item.price * item.quantity;
                    total += itemTotal;
                    
                    html += `
                        <div class="cart-item">
                            <div>
                                <strong>${item.name}</strong><br>
                                <small>₹${item.price} × ${item.quantity}</small>
                            </div>
                            <div>
                                ₹${itemTotal}
                            </div>
                        </div>
                    `;
                });
                
                cartItemsContainer.innerHTML = html;
                cartTotalElement.textContent = `Total: ₹${total}`;
            }
            
            checkoutBtn.addEventListener('click', function() {
                if (cartItems.length === 0) {
                    alert('Your cart is empty');
                    return;
                }
                
                alert('Checkout functionality would be implemented here in a full application. Thank you for shopping with us!');
            });
        });