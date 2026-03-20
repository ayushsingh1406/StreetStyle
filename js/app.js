// app.js - Reusable components and rendering logic

function renderHeader() {
    const headerHTML = `
    <!-- TOP INFO BAR -->
    <div id="navbar1">
        <div id="career"><a href="A-login.html" target="_self" class="nav1-elements">Careers</a></div>
        <div>|</div>
        <div><a href="A-login.html" target="_self" class="nav1-elements">Track Order</a></div>
        <div>|</div>
        <div><a href="A-login.html" target="_self" class="nav1-elements">Store Locator</a></div>
        <div>|</div>
        <div><a href="A-login.html" target="_self" class="nav1-elements">Contact Us</a></div>
        <div>|</div>
        <div><a href="A-login.html" target="_self" class="nav1-elements">Login</a></div>
    </div>

    <!-- MAIN NAVBAR -->
    <header>
        <div class="navbar2" style="padding: 0 20px; box-sizing: border-box;">
            
            <!-- Left Side: Mobile Menu + Logo -->
            <div style="display:flex; align-items:center;">
                <!-- mobile menu toggle (added for responsiveness) -->
                <button id="mobile-menu-btn" onclick="toggleMobileMenu()" style="margin-right:15px;"><i class="fa-solid fa-bars"></i></button>

                <a href="A-Main.html" style="text-decoration:none; color:inherit; display:flex; align-items:center;">
                    <p id="nav2-logo" class="logo" style="padding-left:0; margin:0;">STREETSTYLE</p>
                    <p id="nav2-logo2" class="logo" style="margin:0;">MEN'S FASHION</p>
                </a>
            </div>

            <!-- Center: Navigation Links -->
            <div id="nav-links" class="nav-links">
                <div id="t-shirts"><a href="A-t-shirts.html" class="nav2-items">T-SHIRTS</a></div>
                <div><a href="A-coords.html" class="nav2-items">CO-ORDS</a></div>
                <div><a href="A-Shirts.html" class="nav2-items">SHIRTS</a></div>
                <div><a href="A-bottoms.html" class="nav2-items">BOTTOMS</a></div>
                <div><a href="A-jackets.html" class="nav2-items">JACKETS</a></div>
                <div><a href="A-assesories.html" class="nav2-items">ACCESSORIES</a></div>
            </div>

            <!-- Right Side: Search + Icons -->
            <div style="display:flex; align-items:center; gap: 15px;">
                <div id="search-bar">
                    <div id="search-icon"><i class="fa-solid fa-magnifying-glass"></i></div>
                    <input id="search" type="text" placeholder="Search for products">
                    <div id="search-results" class="search-results-dropdown"></div>
                </div>

                <div class="header-icons" style="padding-right:0;">
                    <a href="A-login.html" id="wishlist"><i class="fa-regular fa-heart"></i></a>
                    <a href="#" id="cart" onclick="event.preventDefault(); window.cart.openCart();">
                        <i class="fa-solid fa-cart-shopping"></i>
                        <span class="cart-count-badge" style="display:none;">0</span>
                    </a>
                </div>
            </div>
        </div>
    </header>
    `;
    const container = document.getElementById('header-container');
    if (container) container.innerHTML = headerHTML;
}

function renderFooter() {
    const footerHTML = `
    <footer>
        <div id="f-pan">
            <div class="f-pan-con">
                <p class="f-pan-head f1">Premium Quality</p>
                <p class="f-pan-c f1">All the clothing products are made from 100%<br>premium quality fabric.</p>
            </div>
            <div class="f-pan-con">
                <p class="f-pan-head">Secure Payments</p>
                <p class="f-pan-c">Highly Secured SSL-Protected Payment<br>Gateway.</p>
            </div>
            <div class="f-pan-con">
                <p class="f-pan-head f2">7 Days Return</p>
                <p class="f-pan-c f2">Return or exchange the orders within<br>7 days of delivery.</p>
            </div>
        </div>

        <div id="mail-sec">
            <div id="coup">
                <p class="f-pan-head f1 siz">Get Coupons & Offers</p>
                <p class="f-pan-c f1">You may unsubscribe at any moment. For that purpose, please find our contact info<br> in the legal notice.</p>
            </div>
            <div id="email">
                <input id="txt" placeholder="Your email address" type="text">
                <input type="submit" value="SUBSCRIBE" class="subs">
                <p style="color:red;margin-top: 7px;">*  <span id="spam">Don't worry we don't spam</span></p>
            </div>
        </div>

        <div id="foot">
            <div id="office">
                <h4>REGISTERED OFFICE ADDRESS</h4><br>
                <p>Powerlook Apparels Pvt Ltd<br>Lotus Corporate Park Wing G02 - 1502,<br>Ram Mandir Lane, off Western Express<br> Highway, Goregaon, Mumbai, 400063</p>
                <br><br><br>
                <h4>OFFICE TIMINGS</h4><br>
                <p>Mon - Sat : 10:00 am - 07:00 pm</p>
            </div>
            <div id="link">
                <span>
                    <h4>USEFUL LINKS</h4><br>
                    <a class="f-link" href="#"><p>Careers</p><br></a>
                    <a class="f-link" href="#"><p>Returns,Exchange & Refund</p><br></a>
                    <a class="f-link" href="#"><p>Terms and conditions</p><br></a>
                    <a class="f-link" href="#"><p>Cancellation Policy</p><br></a>
                    <a class="f-link" href="#"><p>Streetstyle Fanworld</p></a>
                </span>
                <span>
                    <p><br></p><p><br></p>
                    <a class="f-link" href="#"><p>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;About Us</p><br></a>
                    <a class="f-link" href="#"><p>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;Shipping Policy</p><br></a>
                    <a class="f-link" href="#"><p>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;Privacy Policy</p><br></a>
                    <a class="f-link" href="#"><p>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;How to Order</p><br></a>
                    <a class="f-link" href="#"><p>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;Contact Us</p><br></a>
                </span>
            </div>
            <div id="category">
                <h4>CATEGORIES</h4><br>
                <a href="A-t-shirts.html" class="f-link"><p>T-shirts</p><br></a>
                <a href="A-Shirts.html" class="f-link"><p>Shirts</p><br></a>
                <a href="A-bottoms.html" class="f-link"><p>Bottoms</p><br></a>
                <a href="A-coords.html" class="f-link"><p>Co-ords</p><br></a>
                <a href="A-jackets.html" class="f-link"><p>Jackets</p><br></a>
                <a href="A-assesories.html" class="f-link"><p>Accessories</p></a>
            </div>
            <div id="support">
                <h4>SUPPORT</h4><br>
                <p>Mail</p><br>
                <a href="mailto:ayushsingh1406p@gmail.com">ayushsingh1406p@gmail.com</a><br><br>
                <p>Phone</p><br>
                <a href="tel:+919149234538">+91-9149234538</a>
            </div>
        </div>

        <div id="Payment">
            <div id="pay">
                <div id="sec-pay">100% Secure Payment</div>
                <div id="pay-img" style="background-image:url(../assets/f1.svg);"></div>
            </div>
            <div id="follow">
                <div id="sec-pay">Follow us:</div>
                <div class="hndls" style="background-image: url(../assets/fb.svg);"></div>
                <div class="hndls" style="background-image: url(../assets/inst.svg);"></div>
                <div class="hndls" style="background-image: url(../assets/pinterest.svg);"></div>
            </div>
        </div>
        <div id="cr">
            <p>© 2023 @ayushsingh1406p@gmail.com All rights reserved.</p>
        </div>
    </footer>
    `;
    const container = document.getElementById('footer-container');
    if (container) container.innerHTML = footerHTML;
}

function renderProductModal() {
    const modalHTML = `
        <div id="product-modal-overlay" class="product-modal-overlay" onclick="closeProductModal()"></div>
        <div id="product-modal" class="product-modal">
            <button class="close-modal" onclick="closeProductModal()"><i class="fa-solid fa-xmark"></i></button>
            <div class="product-modal-content" id="product-modal-content">
                <!-- Content gets injected here dynamically -->
            </div>
        </div>
    `;
    document.body.insertAdjacentHTML('beforeend', modalHTML);
}

function openProductModal(productId) {
    const product = window.productsData.find(p => p.id === productId);
    if (!product) return;

    const content = document.getElementById('product-modal-content');
    content.innerHTML = `
        <div class="modal-image-col">
            <img src="${product.image}" alt="${product.name}" />
        </div>
        <div class="modal-details-col">
            <h2>${product.name}</h2>
            <div class="f-rating modal-rating">
                <span class="rating">
                    <span class="rating-icon"><i class="fa-solid fa-star"></i></span>
                    <span class="rating-point">${product.rating}</span>
                </span>
                <span class="rating-no">&nbsp;(${product.reviews} reviews)</span>
            </div>
            <p class="modal-price">
                ₹${product.price} 
                <s style="color:rgb(156, 154, 154);font-size:15px;">₹${product.originalPrice}</s> 
                <span class="discount-badge">${product.discount}</span>
            </p>
            <div class="modal-description">
                ${product.description}
            </div>
            <button class="add-to-cart-btn btn-large" onclick="event.stopPropagation(); window.cart.add(${JSON.stringify(product).replace(/"/g, '&quot;')}); closeProductModal();">
                Add To Cart
            </button>
        </div>
    `;

    document.getElementById('product-modal-overlay').classList.add('active');
    document.getElementById('product-modal').classList.add('active');
}

function closeProductModal() {
    document.getElementById('product-modal-overlay').classList.remove('active');
    document.getElementById('product-modal').classList.remove('active');
}

function toggleMobileMenu() {
    const navLinks = document.getElementById('nav-links');
    navLinks.classList.toggle('active');
}

// Generate the HTML for an array of products
function generateProductGridHTML(productsArray) {
    let html = '';
    // Group into rows of 4 (for desktop structure) or just render div class="new-arrival"
    for (let i = 0; i < productsArray.length; i += 4) {
        const row = productsArray.slice(i, i + 4);
        html += '<div class="new-arrival" style="display:flex; flex-wrap:wrap; justify-content:center; gap:20px; text-align:left; margin-bottom:40px;">';
        
        row.forEach((product, index) => {
            const startClass = index === 0 ? 'new-arr-start' : '';
            const endClass = index === 3 ? 'new-arr-end' : '';
            
            html += `
            <div class="new-arr ${startClass} ${endClass}" style="cursor:pointer;" onclick="openProductModal('${product.id}')">
                <div class="new-img" style="background-image:url('${product.image}')"></div>
                <div class="product-info-wrap" style="padding: 10px;">
                    <h4 style="white-space:nowrap; overflow:hidden; text-overflow:ellipsis;" title="${product.name}">${product.name}</h4>
                    <p style="margin-top: 5px;">₹${product.price} 
                        <s style="color:rgb(156, 154, 154);font-size:15px;">₹${product.originalPrice}</s> 
                        <span style="color:#009662;font-size:15px;">(${product.discount})</span>
                    </p>
                    <div class="f-rating" style="margin-top:5px;">
                        <span class="rating">
                            <span class="rating-icon"><i class="fa-solid fa-star"></i></span>
                            <span class="rating-point">${product.rating}</span>
                        </span>
                        <span class="rating-no">&nbsp;(${product.reviews})</span>
                    </div>
                </div>
                <button class="add-to-cart-btn-small" onclick="event.stopPropagation(); window.cart.add(${JSON.stringify(product).replace(/"/g, '&quot;')})" style="width:100%; padding:10px; background:#000; color:#fff; cursor:pointer; border:none; margin-top:10px;">ADD TO CART</button>
            </div>
            `;
        });
        
        html += '</div>';
    }
    return html;
}

function loadDynamicGrids() {
    // Determine page context and inject products
    const mainNewArrivals = document.getElementById('main-new-arrivals-container');
    const mainSeasonsBest = document.getElementById('main-seasons-best-container');
    const categoryGrid = document.getElementById('category-products-container');

    if (mainNewArrivals) {
        const newArrivals = window.productsData.filter(p => p.isNewArrival).slice(0, 8);
        mainNewArrivals.innerHTML = generateProductGridHTML(newArrivals);
    }

    if (mainSeasonsBest) {
        const seasonsBest = window.productsData.filter(p => p.isSeasonBest).slice(0, 8);
        mainSeasonsBest.innerHTML = generateProductGridHTML(seasonsBest);
    }

    if (categoryGrid) {
        const category = categoryGrid.dataset.category;
        const productsForCategory = window.productsData.filter(p => p.category === category);
        categoryGrid.innerHTML = generateProductGridHTML(productsForCategory);
        
        // Update counts
        const countSpan = document.getElementById('category-count');
        if(countSpan) countSpan.textContent = productsForCategory.length + ' Products';
    }
}

function setupSearch() {
    const searchInput = document.getElementById('search');
    const searchResults = document.getElementById('search-results');
    
    if (!searchInput || !searchResults) return;

    searchInput.addEventListener('input', (e) => {
        const query = e.target.value.toLowerCase().trim();
        if (query.length < 2) {
            searchResults.style.display = 'none';
            return;
        }

        const matches = window.productsData.filter(p => 
            p.name.toLowerCase().includes(query) || 
            p.category.toLowerCase().includes(query)
        ).slice(0, 5); // top 5 results

        if (matches.length > 0) {
            searchResults.innerHTML = matches.map(p => `
                <div class="search-result-item" onclick="openProductModal('${p.id}'); document.getElementById('search-results').style.display='none';">
                    <img src="${p.image}" width="40" height="50" style="object-fit:cover;">
                    <div style="margin-left:10px; flex:1;">
                        <div style="font-size:14px; font-weight:bold;">${p.name}</div>
                        <div style="font-size:12px; color:#555;">₹${p.price}</div>
                    </div>
                </div>
            `).join('');
            searchResults.style.display = 'block';
        } else {
            searchResults.innerHTML = '<div style="padding:10px; color:#777;">No products found</div>';
            searchResults.style.display = 'block';
        }
    });

    // close search dropdown when clicking outside
    document.addEventListener('click', (e) => {
        if (!e.target.closest('#search-bar')) {
            searchResults.style.display = 'none';
        }
    });
}

document.addEventListener('DOMContentLoaded', () => {
    renderHeader();
    renderFooter();
    renderProductModal();
    loadDynamicGrids();
    setupSearch();
    
    // Ensure cart badge shows empty if 0 depending on implementation
    if(window.cart) window.cart.updateCartCount();
});
