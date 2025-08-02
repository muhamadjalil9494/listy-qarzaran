document.addEventListener('DOMContentLoaded', function() {
    const productForm = document.getElementById('productForm');
    const productList = document.getElementById('productList');
    let products = [];
    
    // Load products from localStorage if available
    if (localStorage.getItem('products')) {
        products = JSON.parse(localStorage.getItem('products'));
        renderProducts();
    }
    
    // Form submission
    productForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const name = document.getElementById('productName').value;
        const price = parseFloat(document.getElementById('productPrice').value);
        const description = document.getElementById('productDescription').value;
        
        // Create new product object
        const newProduct = {
            id: Date.now(),
            name: name,
            price: price,
            description: description,
            dateAdded: new Date().toLocaleString()
        };
        
        // Add to products array
        products.push(newProduct);
        
        // Save to localStorage
        localStorage.setItem('products', JSON.stringify(products));
        
        // Render products
        renderProducts();
        
        // Reset form
        productForm.reset();
    });
    
    // Render products list
    function renderProducts() {
        if (products.length === 0) {
            productList.innerHTML = `
                <div class="col-12 empty-state">
                    <p class="text-muted text-center">No products added yet.</p>
                </div>
            `;
            return;
        }
        
        productList.innerHTML = '';
        
        products.forEach(product => {
            const productCard = document.createElement('div');
            productCard.className = 'col-md-6 col-lg-4';
            productCard.innerHTML = `
                <div class="card product-card mb-3">
                    <div class="card-body">
                        <div class="d-flex justify-content-between align-items-start">
                            <h5 class="card-title">${product.name}</h5>
                            <span class="badge bg-success price-badge">$${product.price.toFixed(2)}</span>
                        </div>
                        <p class="card-text text-muted">${product.description}</p>
                        <div class="d-flex justify-content-between align-items-center">
                            <small class="text-muted">Added: ${product.dateAdded}</small>
                            <button class="btn btn-sm btn-outline-danger delete-btn" data-id="${product.id}">Delete</button>
                        </div>
                    </div>
                </div>
            `;
            productList.appendChild(productCard);
        });
        
        // Add event listeners to delete buttons
        document.querySelectorAll('.delete-btn').forEach(button => {
            button.addEventListener('click', function() {
                const productId = parseInt(this.getAttribute('data-id'));
                products = products.filter(product => product.id !== productId);
                localStorage.setItem('products', JSON.stringify(products));
                renderProducts();
            });
        });
    }
});