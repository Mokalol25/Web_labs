const products = [
    {
        id: 'sapphire-01',
        name: 'Синій сапфір',
        origin: '2,4 ct',
        color: 'Синій',
        carats: 2.4,
        price: 18400,
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQE4ydLTjfJAkyrVemKB0CLh3Hy06q808jCHvpnTvWExg&s=10',
        description: 'Глибокий синій відтінок і класичне огранювання овалом.'
    },
    {
        id: 'emerald-01',
        name: 'Смарагд',
        origin: '1,8 ct',
        color: 'Зелений',
        carats: 1.8,
        price: 22600,
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSxtYd7jxij0TeYryhgkSwD6Wy4S3OzuqcSLqKcSoHodw&s=10',
        description: 'Насичений зелений колір у витонченому прямокутному огранюванні.'
    },
    {
        id: 'ruby-01',
        name: 'Рубін кольору граната',
        origin: '1,2 ct',
        color: 'Червоний',
        carats: 1.2,
        price: 31200,
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSPFScTG_5C0UYyE5KRE6z20y927g9CQ39m07TwuOmNtgEhhSRsop3YcQ&s=10',
        description: 'Яскравий червоний камінь із виразним блиском і теплим тоном.'
    },
    {
        id: 'amethyst-01',
        name: 'Аметист',
        origin: '5,6 ct',
        color: 'Фіолетовий',
        carats: 5.6,
        price: 6900,
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQRjPqWNMoHodep_dSDo7ENmVTlwbqR7U9XIQcfucqxd2A34FA5opln0pXg&s=10',
        description: 'Великий фіолетовий аметист з чистим блиском і ніжною гамою.'
    }
];

let cart = [];

function escapeHtml(value) {
    return String(value ?? '').replace(/[&<>"']/g, (character) => ({
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#39;'
    })[character]);
}

function formatPrice(price) {
    return `${Number(price).toLocaleString('uk-UA')} грн`;
}

function getVisibleProducts() {
    const query = document.querySelector('#product-search').value.trim().toLocaleLowerCase('uk-UA');
    const sortBy = document.querySelector('#product-sort').value;

    const filtered = products.filter((product) => {
        if (!query) return true;
        const searchableText = `${product.name} ${product.description} ${product.origin} ${product.color}`.toLocaleLowerCase('uk-UA');
        return searchableText.includes(query);
    });

    const sorted = [...filtered];
    if (sortBy === 'price-asc') sorted.sort((a, b) => a.price - b.price);
    if (sortBy === 'price-desc') sorted.sort((a, b) => b.price - a.price);
    if (sortBy === 'color-asc') sorted.sort((a, b) => a.color.localeCompare(b.color, 'uk-UA'));
    if (sortBy === 'carats-asc') sorted.sort((a, b) => a.carats - b.carats);
    if (sortBy === 'carats-desc') sorted.sort((a, b) => b.carats - a.carats);

    return sorted;
}

function renderProducts() {
    const visibleProducts = getVisibleProducts();

    document.querySelector('#empty-products').hidden = products.length > 0;
    document.querySelector('#empty-search').hidden = products.length === 0 || visibleProducts.length > 0;

    // Підрахунок загальної суми полів через reduce()
    const totalPrice = visibleProducts.reduce((sum, product) => sum + product.price, 0);
    const totalCarats = visibleProducts.reduce((sum, product) => sum + product.carats, 0);

    document.querySelector('#catalog-total-price').textContent = formatPrice(totalPrice);
    document.querySelector('#catalog-total-carats').textContent = `${Number(totalCarats.toFixed(2)).toLocaleString('uk-UA')} ct`;

    document.querySelector('#product-grid').innerHTML = visibleProducts.map((product) => `
        <article class="product-card">
            <div class="product-image-wrap">
                <img src="${escapeHtml(product.image)}" alt="${escapeHtml(product.name)}" class="product-image" loading="lazy">
                <span class="product-origin">${product.carats.toLocaleString('uk-UA')} ct · ${escapeHtml(product.color)}</span>
            </div>
            <div class="product-details">
                <h3>${escapeHtml(product.name)}</h3>
                <p class="product-description">${escapeHtml(product.description)}</p>
                <div class="product-footer">
                    <strong>${formatPrice(product.price)}</strong>
                    <div class="product-actions">
                        <button class="button button-primary product-buy btn-add" data-id="${escapeHtml(product.id)}" type="button">До кошика +</button>
                    </div>
                </div>
            </div>
        </article>
    `).join('');
}

function renderCart() {
    const cartItems = cart
        .map((cartItem) => ({ ...cartItem, product: products.find((product) => product.id === cartItem.productId) }))
        .filter((item) => item.product);

    const total = cartItems.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);
    const count = cartItems.reduce((sum, item) => sum + item.quantity, 0);

    document.querySelector('#cart-count').textContent = count;
    document.querySelector('#cart-total').textContent = formatPrice(total);
    document.querySelector('#cart-empty').hidden = cartItems.length > 0;

    document.querySelector('#cart-items').innerHTML = cartItems.map((item) => `
        <div class="cart-item">
            <div class="cart-item-copy">
                <strong>${escapeHtml(item.product.name)}</strong>
                <span>${formatPrice(item.product.price)}</span>
            </div>
            <div class="cart-item-controls">
                <button type="button" class="btn-minus" data-id="${escapeHtml(item.productId)}" aria-label="Зменшити кількість">−</button>
                <span>${item.quantity}</span>
                <button type="button" class="btn-plus" data-id="${escapeHtml(item.productId)}" aria-label="Збільшити кількість">+</button>
                <button type="button" class="cart-remove btn-remove" data-id="${escapeHtml(item.productId)}" aria-label="Прибрати з кошика">×</button>
            </div>
        </div>
    `).join('');
}

function addToCart(id) {
    const item = cart.find((cartItem) => cartItem.productId === id);
    if (item) item.quantity++;
    else cart.push({ productId: id, quantity: 1 });
    renderCart();
}

function changeQuantity(id, delta) {
    const item = cart.find((cartItem) => cartItem.productId === id);
    if (item) item.quantity += delta;
    cart = cart.filter((cartItem) => cartItem.quantity > 0);
    renderCart();
}

document.querySelector('#product-grid').addEventListener('click', (event) => {
    const button = event.target.closest('button');
    if (!button) return;
    if (button.classList.contains('btn-add')) addToCart(button.dataset.id);
});

document.querySelector('#cart-items').addEventListener('click', (event) => {
    const button = event.target.closest('button');
    if (!button) return;

    const id = button.dataset.id;
    if (button.classList.contains('btn-plus')) changeQuantity(id, 1);
    if (button.classList.contains('btn-minus')) changeQuantity(id, -1);
    if (button.classList.contains('btn-remove')) {
        cart = cart.filter((item) => item.productId !== id);
        renderCart();
    }
});

document.querySelector('#catalog-search-form').addEventListener('submit', (event) => {
    event.preventDefault();
    renderProducts();
});
document.querySelector('#product-search').addEventListener('input', renderProducts);
document.querySelector('#product-sort').addEventListener('change', renderProducts);

renderProducts();
renderCart();