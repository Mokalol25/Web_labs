const STORAGE_PRODUCTS_KEY = 'gem-store-lab4-products';
const STORAGE_CART_KEY = 'gem-store-lab4-cart';

const starterProducts = [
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

let products = JSON.parse(localStorage.getItem(STORAGE_PRODUCTS_KEY) || 'null') || starterProducts;
let cart = JSON.parse(localStorage.getItem(STORAGE_CART_KEY) || '[]');
let editingId = null;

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

function saveAndRender() {
    localStorage.setItem(STORAGE_PRODUCTS_KEY, JSON.stringify(products));
    localStorage.setItem(STORAGE_CART_KEY, JSON.stringify(cart));
    renderProducts();
    renderCart();
}

function getVisibleProducts() {
    const query = document.querySelector('#product-search').value.trim().toLocaleLowerCase('uk-UA');
    const sortBy = document.querySelector('#product-sort').value;

    const filtered = products.filter((product) => {
        if (!query) return true;
        const text = `${product.name} ${product.description} ${product.origin} ${product.color}`.toLocaleLowerCase('uk-UA');
        return text.includes(query);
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

    const totalPrice = visibleProducts.reduce((sum, product) => sum + Number(product.price), 0);
    const totalCarats = visibleProducts.reduce((sum, product) => sum + Number(product.carats), 0);

    document.querySelector('#catalog-total-price').textContent = formatPrice(totalPrice);
    document.querySelector('#catalog-total-carats').textContent = `${Number(totalCarats.toFixed(2)).toLocaleString('uk-UA')} ct`;

    document.querySelector('#product-grid').innerHTML = visibleProducts.map((product) => `
        <article class="product-card">
            <div class="product-image-wrap">
                <img src="${escapeHtml(product.image)}" alt="${escapeHtml(product.name)}" class="product-image" loading="lazy">
                <span class="product-origin">${Number(product.carats).toLocaleString('uk-UA')} ct · ${escapeHtml(product.color)}</span>
            </div>
            <div class="product-details">
                <h3>${escapeHtml(product.name)}</h3>
                <p class="product-description">${escapeHtml(product.description)}</p>
                <div class="product-footer">
                    <strong>${formatPrice(product.price)}</strong>
                    <div class="product-actions">
                        <button class="text-button btn-edit" data-id="${escapeHtml(product.id)}" type="button">Змінити</button>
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
    saveAndRender();
}

function changeQuantity(id, delta) {
    const item = cart.find((cartItem) => cartItem.productId === id);
    if (item) item.quantity += delta;
    cart = cart.filter((cartItem) => cartItem.quantity > 0);
    saveAndRender();
}

function openDialog(product = null) {
    editingId = product ? product.id : null;
    const form = document.querySelector('#product-form');

    document.querySelector('#product-dialog-title').textContent = product ? 'Змінити камінь' : 'Новий камінь';
    form.name.value = product?.name || '';
    form.origin.value = product?.origin || '';
    form.color.value = product?.color || '';
    form.carats.value = product?.carats || '';
    form.price.value = product?.price || '';
    form.image.value = product?.image || '';
    form.description.value = product?.description || '';
    document.querySelector('#product-dialog').showModal();
}

function showValidationModal(errors) {
    document.querySelector('#error-list').innerHTML = errors
        .map((message) => `<li>${escapeHtml(message)}</li>`)
        .join('');
    document.querySelector('#error-dialog').showModal();
}

function validateForm(form) {
    const errors = [];

    if (!form.name.value.trim() || form.name.validity.tooShort || form.name.validity.tooLong) {
        errors.push('Назва картки обов’язкова (від 2 до 60 символів).');
    }
    if (!form.origin.value.trim() || form.origin.validity.tooLong) {
        errors.push('Походження або різновид є обов’язковим (до 80 символів).');
    }
    if (!form.color.value.trim() || form.color.validity.tooLong) {
        errors.push('Колір є обов’язковим (до 40 символів).');
    }
    if (!form.carats.checkValidity() || Number(form.carats.value) <= 0) {
        errors.push('Каратність має бути додатним числом від 0.01 до 500.');
    }
    if (!form.price.checkValidity() || Number(form.price.value) < 1) {
        errors.push('Ціна має бути цілим числом не менше 1 грн.');
    }
    if (form.image.value.trim() && !form.image.checkValidity()) {
        errors.push('Посилання на фото має бути коректним URL (починатися з http:// або https://).');
    }
    if (!form.description.value.trim() || form.description.validity.tooShort || form.description.validity.tooLong) {
        errors.push('Опис обов’язковий (від 5 до 240 символів).');
    }

    return errors;
}

document.querySelector('#product-form').addEventListener('submit', (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    const errors = validateForm(form);

    if (errors.length > 0) {
        showValidationModal(errors);
        return;
    }

    const productData = {
        name: form.name.value.trim(),
        origin: form.origin.value.trim(),
        color: form.color.value.trim(),
        carats: Number(form.carats.value),
        price: Number(form.price.value),
        image: form.image.value.trim(),
        description: form.description.value.trim()
    };

    if (editingId) {
        products = products.map((item) => item.id === editingId ? { id: editingId, ...productData } : item);
    } else {
        products.unshift({ id: `gem-${Date.now()}`, ...productData });
    }

    document.querySelector('#product-dialog').close();
    saveAndRender();
});

document.querySelectorAll('[data-close]').forEach((button) => {
    button.addEventListener('click', () => button.closest('dialog').close());
});

document.querySelector('#product-grid').addEventListener('click', (event) => {
    const button = event.target.closest('button');
    if (!button) return;

    const id = button.dataset.id;
    if (button.classList.contains('btn-add')) addToCart(id);
    if (button.classList.contains('btn-edit')) openDialog(products.find((product) => product.id === id));
});

document.querySelector('#cart-items').addEventListener('click', (event) => {
    const button = event.target.closest('button');
    if (!button) return;

    const id = button.dataset.id;
    if (button.classList.contains('btn-plus')) changeQuantity(id, 1);
    if (button.classList.contains('btn-minus')) changeQuantity(id, -1);
    if (button.classList.contains('btn-remove')) {
        cart = cart.filter((item) => item.productId !== id);
        saveAndRender();
    }
});

document.querySelector('#add-product-button').addEventListener('click', () => openDialog());
document.querySelector('#catalog-search-form').addEventListener('submit', (event) => {
    event.preventDefault();
    renderProducts();
});
document.querySelector('#product-search').addEventListener('input', renderProducts);
document.querySelector('#product-sort').addEventListener('change', renderProducts);

saveAndRender();