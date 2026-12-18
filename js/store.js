// міст між сервером
const API_URL = '/api/products';

let products = [];
let allProducts = [];
let cart = JSON.parse(localStorage.getItem('gem-store-cart') || '[]');
let editingId = null;
let productQueryController = null;
let productQueryVersion = 0;

function getCarats(product) {
    if (Number.isFinite(Number(product.carats)) && Number(product.carats) > 0) return Number(product.carats);
    const legacyCarats = String(product.origin || '');
    return legacyCarats ? Number(legacyCarats[0].replace(',', '.')) : 0;
}

function getColor(product) {
    return product.color || 'Не вказано';
}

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

// функція для запитів до API
async function requestProducts(url = API_URL, options = {}) {
    const response = await fetch(url, {
        ...options,
        headers: {
            ...(options.body ? { 'Content-Type': 'application/json' } : {}),
            ...options.headers
        }
    });

    if (!response.ok) {
        const error = await response.json().catch(() => ({}));
        throw new Error(error.error || `Помилка сервера (${response.status})`);
    }

    if (response.status === 204) return null;
    return response.json();
}

function updateApp() {
    localStorage.setItem('gem-store-cart', JSON.stringify(cart));
    renderProducts();
    renderCart();
}

function renderProducts() {
    document.querySelector('#empty-products').hidden = allProducts.length > 0;
    document.querySelector('#empty-search').hidden = allProducts.length === 0 || products.length > 0;

    document.querySelector('#product-grid').innerHTML = products.map((product) => `
        <article class="product-card">
            <div class="product-image-wrap">
                <img src="${escapeHtml(product.image)}" alt="${escapeHtml(product.name)}" class="product-image" loading="lazy">
                <span class="product-origin">${getCarats(product).toLocaleString('uk-UA')} ct · ${escapeHtml(getColor(product))}</span>
            </div>
            <div class="product-details">
                <h3>${escapeHtml(product.name)}</h3>
                <p class="product-description">${escapeHtml(product.description)}</p>
                <div class="product-footer">
                    <strong>${formatPrice(product.price)}</strong>
                    <div class="product-actions">
                        <button class="text-button btn-edit" data-id="${escapeHtml(product.id)}" type="button">Змінити</button>
                        <button class="text-button text-button-danger btn-delete" data-id="${escapeHtml(product.id)}" type="button">Видалити</button>
                        <button class="button button-primary product-buy btn-add" data-id="${escapeHtml(product.id)}" type="button">До кошика +</button>
                    </div>
                </div>
            </div>
        </article>
    `).join('');
}

function renderCart() {
    const cartItems = cart
        .map((cartItem) => ({ ...cartItem, product: allProducts.find((product) => product.id === cartItem.productId) }))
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
    updateApp();
}

function changeQuantity(id, delta) {
    const item = cart.find((cartItem) => cartItem.productId === id);
    if (item) item.quantity += delta;
    cart = cart.filter((cartItem) => cartItem.quantity > 0);
    updateApp();
}

async function deleteProduct(id) {
    if (!confirm('Видалити цю картку?')) return;

    try {
        // Використовуємо API для видалення картки
        await requestProducts(`${API_URL}/${encodeURIComponent(id)}`, { method: 'DELETE' });
        
        allProducts = allProducts.filter((product) => product.id !== id);
        cart = cart.filter((item) => item.productId !== id);
        updateApp();
        await loadVisibleProducts();
    } catch (error) {
        showCatalogMessage(error.message);
    }
}

function showCatalogMessage(message) {
    const element = document.querySelector('#catalog-message');
    element.textContent = message;
    element.hidden = !message;
}

function showMessage(message, isError = false) {
    const element = document.querySelector('#product-message');
    element.textContent = message;
    element.classList.toggle('is-error', isError);
    element.classList.toggle('is-success', !isError);
}

function openDialog(product = null) {
    editingId = product ? product.id : null;
    const form = document.querySelector('#product-form');

    document.querySelector('#product-dialog-title').textContent = product ? 'Змінити камінь' : 'Новий камінь';
    form.name.value = product?.name || '';
    form.origin.value = product?.origin || '';
    form.color.value = product ? getColor(product) : '';
    form.carats.value = product ? getCarats(product) || '' : '';
    form.price.value = product?.price || '';
    form.image.value = product?.image || '';
    form.description.value = product?.description || '';
    showMessage('');
    document.querySelector('#product-dialog').showModal();
}

document.querySelector('#product-form').addEventListener('submit', async (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    const product = {
        name: form.name.value.trim(),
        origin: form.origin.value.trim(),
        color: form.color.value.trim(),
        carats: Number(form.carats.value),
        price: Number(form.price.value),
        image: form.image.value.trim(),
        description: form.description.value.trim()
    };
    const submitButton = form.querySelector('[type="submit"]');
    submitButton.disabled = true;
    showMessage('');

    try {
        // Створення та оновлення карток
        const savedProduct = await requestProducts(
            editingId ? `${API_URL}/${encodeURIComponent(editingId)}` : API_URL,
            {
                method: editingId ? 'PUT' : 'POST',
                body: JSON.stringify(product)
            }
        );

        if (editingId) allProducts = allProducts.map((item) => item.id === editingId ? savedProduct : item);
        else allProducts.unshift(savedProduct);
        updateApp();
        document.querySelector('#product-dialog').close();
        await loadVisibleProducts();
    } catch (error) {
        showMessage(error.message, true);
    } finally {
        submitButton.disabled = false;
    }
});

document.querySelectorAll('[data-close]').forEach((button) => {
    button.addEventListener('click', () => button.closest('dialog').close());
});

document.querySelector('#product-grid').addEventListener('click', (event) => {
    const button = event.target.closest('button');
    if (!button) return;

    const id = button.dataset.id;
    if (button.classList.contains('btn-add')) addToCart(id);
    if (button.classList.contains('btn-delete')) deleteProduct(id);
    if (button.classList.contains('btn-edit')) openDialog(allProducts.find((product) => product.id === id));
});

document.querySelector('#cart-items').addEventListener('click', (event) => {
    const button = event.target.closest('button');
    if (!button) return;

    const id = button.dataset.id;
    if (button.classList.contains('btn-plus')) changeQuantity(id, 1);
    if (button.classList.contains('btn-minus')) changeQuantity(id, -1);
    if (button.classList.contains('btn-remove')) {
        cart = cart.filter((item) => item.productId !== id);
        updateApp();
    }
});

document.querySelector('#add-product-button').addEventListener('click', () => openDialog());
document.querySelector('#catalog-search-form').addEventListener('submit', (event) => {
    event.preventDefault();
    loadVisibleProducts();
});
document.querySelector('#product-sort').addEventListener('change', loadVisibleProducts);

async function loadVisibleProducts() {
    productQueryController?.abort();
    const controller = new AbortController();
    productQueryController = controller;
    const queryVersion = ++productQueryVersion;
    const parameters = new URLSearchParams({
        q: document.querySelector('#product-search').value,
        sort: document.querySelector('#product-sort').value
    });

    try {
        const matchingProducts = await requestProducts(`${API_URL}?${parameters}`, { signal: controller.signal });
        if (queryVersion !== productQueryVersion) return;
        products = matchingProducts;
        showCatalogMessage('');
        renderProducts();
    } catch (error) {
        if (error.name === 'AbortError' || queryVersion !== productQueryVersion) return;
        showCatalogMessage(`Не вдалося оновити каталог: ${error.message}`);
    }
}

// Завантаження даних з сервера
requestProducts()
    .then((loadedProducts) => {
        allProducts = loadedProducts;
        updateApp();
        return loadVisibleProducts();
    })
    .catch((error) => {
        document.querySelector('#empty-products').hidden = true;
        document.querySelector('#product-grid').innerHTML = '';
        showCatalogMessage(`Не вдалося завантажити каталог: ${error.message}`);
    });