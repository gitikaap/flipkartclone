
const products = [
    { id: 1, name: "iPhone 15", price: "₹79,900", image: "https://thanhtaostore.com/public/upload/images/hinhsanpham/iphone-13-256gb-42311683884383.jpg" },
    { id: 2, name: "Samsung TV", price: "₹45,000", image: "https://m.media-amazon.com/images/I/81Yd+LzR+4L._AC_SL1500_.jpg" },
    { id: 3, name: "Boat Headphones", price: "₹1,999", image: "https://m.media-amazon.com/images/I/61stQYWQO4L.jpg" },
    { id: 4, name: "Nike Shoes", price: "₹5,499", image: "https://i.ebayimg.com/images/g/HfwAAOSwVjZj99~Z/s-l1600.jpg" },
    { id: 5, name: "Laptop Dell", price: "₹65,000", image: "https://i.dell.com/is/image/DellContent/content/dam/ss2/product-images/dell-client-products/notebooks/latitude-notebooks/latitude-14-5440-laptop/media-gallery/gray/notebook-latitude-14-5440-t-emza-gray-gallery-1.psd?fmt=png-alpha&pscan=auto&scl=1&hei=804&wid=1349&qlt=100,1&resMode=sharp2&size=1349,804&chrss=full" },
    { id: 6, name: "Watch Casio", price: "₹2,500", image: "https://www.fashionbeans.com/wp-content/uploads/2023/02/mattheram_wearingaA158WA-1DFcasio.jpg" }
];

const productGrid = document.getElementById('productGrid');
let cart = JSON.parse(localStorage.getItem('cart')) || [];

function renderProducts() {
    productGrid.innerHTML = products.map(product => `
        <div class="product-card">
            <div class="product-image">
  <img src="${product.image}" alt="${product.name}" loading="lazy">
</div>

            <div class="product-info">
                <h3>${product.name}</h3>
                <div class="price">${product.price}</div>
                <button class="add-to-cart" onclick="addToCart(${product.id})">Add to Cart</button>
            </div>
        </div>
    `).join('');
}

function addToCart(id) {
    const product = products.find(p => p.id === id);
    cart.push(product);
    localStorage.setItem('cart', JSON.stringify(cart));
    alert(`${product.name} added to cart! (${cart.length} items)`);
}

renderProducts();


document.querySelector('.search-bar input').addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        const query = e.target.value.toLowerCase();
        const filtered = products.filter(p => p.name.toLowerCase().includes(query));
        
        console.log('Filtered:', filtered);
    }
});
