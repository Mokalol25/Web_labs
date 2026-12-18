const express = require('express');
const Database = require('better-sqlite3');
const path = require('node:path');
const fs = require('node:fs');
const { randomUUID } = require('node:crypto');

const app = express();
const port = Number(process.env.PORT) || 3000;
const dataDirectory = path.join(__dirname, 'data');
const databasePath = path.join(dataDirectory, 'gem-store.sqlite');
fs.mkdirSync(dataDirectory, { recursive: true });

const isNewDatabase = !fs.existsSync(databasePath);
const database = new Database(databasePath);
database.pragma('journal_mode = WAL');
database.function('fold_text', (value) => String(value ?? '').toLocaleLowerCase('uk-UA'));
database.exec(`CREATE TABLE IF NOT EXISTS
    products (
        id TEXT PRIMARY KEY,
        name TEXT NOT NULL,
        origin TEXT NOT NULL,
        color TEXT NOT NULL,
        carats REAL NOT NULL CHECK (carats > 0),
        price REAL NOT NULL CHECK (price > 0),
        image TEXT NOT NULL DEFAULT '',
        description TEXT NOT NULL
    )
`);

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

const productSortOrders = {
    default: 'rowid',
    'price-asc': 'price ASC, rowid',
    'price-desc': 'price DESC, rowid',
    'color-asc': 'fold_text(color) ASC, rowid',
    'carats-asc': 'carats ASC, rowid',
    'carats-desc': 'carats DESC, rowid'
};
const selectProducts = (search, sort) => {
    const conditions = search
        ? `WHERE instr(fold_text(name || ' ' || description || ' ' || origin || ' ' || color), fold_text(?)) > 0`
        : '';
    const query = database.prepare(`SELECT * FROM products ${conditions} ORDER BY ${productSortOrders[sort]}`);
    return search ? query.all(search) : query.all();
};
const selectProduct = database.prepare('SELECT * FROM products WHERE id = ?');
const insertProduct = database.prepare(`
    INSERT INTO products (id, name, origin, color, carats, price, image, description)
    VALUES (@id, @name, @origin, @color, @carats, @price, @image, @description)
`);
const updateProduct = database.prepare(`
    UPDATE products
    SET name = @name, origin = @origin, color = @color, carats = @carats, price = @price, image = @image, description = @description
    WHERE id = @id
`);

if (isNewDatabase) {
    const seedProducts = database.transaction(() => {
        starterProducts.forEach((product) => insertProduct.run(product));
    });
    seedProducts();
}

app.use(express.json({ limit: '20kb' }));

app.get('/', (request, response) => response.sendFile(path.join(__dirname, 'index.html')));
app.get('/style.css', (request, response) => response.sendFile(path.join(__dirname, 'style.css')));
app.get('/js/store.js', (request, response) => response.sendFile(path.join(__dirname, 'js', 'store.js')));

app.get('/api/products', (request, response) => {
    const { q = '', sort = 'default' } = request.query;
    if (typeof q !== 'string' || q.length > 100) {
        return response.status(400).json({ error: 'Пошуковий запит має містити не більше 100 символів.' });
    }
    if (typeof sort !== 'string' || !Object.hasOwn(productSortOrders, sort)) {
        return response.status(400).json({ error: 'Невідомий параметр сортування.' });
    }
    response.json(selectProducts(q.trim(), sort));
});

app.get('/api/products/:id', (request, response) => {
    const product = selectProduct.get(request.params.id);
    if (!product) return response.status(404).json({ error: 'Картку не знайдено.' });
    response.json(product);
});

function validateProduct(body) {
    if (!body || typeof body !== 'object' || Array.isArray(body)) {
        const error = new Error('Надішліть дані картки у форматі JSON.');
        error.status = 400;
        throw error;
    }

    const product = {
        name: typeof body.name === 'string' ? body.name.trim() : '',
        origin: typeof body.origin === 'string' ? body.origin.trim() : '',
        color: typeof body.color === 'string' ? body.color.trim() : '',
        carats: Number(body.carats),
        price: Number(body.price),
        image: typeof body.image === 'string' ? body.image.trim() : '',
        description: typeof body.description === 'string' ? body.description.trim() : ''
    };
    const validText = product.name.length > 0 && product.name.length <= 60
        && product.origin.length > 0 && product.origin.length <= 80
        && product.color.length > 0 && product.color.length <= 40
        && product.description.length > 0 && product.description.length <= 240;
    const validNumbers = Number.isFinite(product.carats) && product.carats > 0
        && Number.isFinite(product.price) && product.price > 0;
    let validImage = !product.image;
    if (product.image && product.image.length <= 2048) {
        try {
            validImage = ['http:', 'https:'].includes(new URL(product.image).protocol);
        } catch {
            validImage = false;
        }
    }

    if (!validText || !validNumbers || !validImage) {
        const error = new Error('Перевірте заповнення полів: текст, ціна, карати або посилання на фото некоректні.');
        error.status = 400;
        throw error;
    }

    return product;
}

app.post('/api/products', (request, response) => {
    const product = { id: randomUUID(), ...validateProduct(request.body) };
    insertProduct.run(product);
    response.status(201).json(product);
});

app.put('/api/products/:id', (request, response) => {
    const existingProduct = selectProduct.get(request.params.id);
    if (!existingProduct) return response.status(404).json({ error: 'Картку не знайдено.' });

    const product = { id: request.params.id, ...validateProduct(request.body) };
    updateProduct.run(product);
    response.json(product);
});

app.delete('/api/products/:id', (request, response) => {
    const result = database.prepare('DELETE FROM products WHERE id = ?').run(request.params.id);
    if (result.changes === 0) return response.status(404).json({ error: 'Картку не знайдено.' });
    response.status(204).end();
});

app.use((error, request, response, next) => {
    if (response.headersSent) return next(error);

    const status = error.status || (error.type === 'entity.parse.failed' ? 400 : 500);
    if (status >= 500) console.error(error);
    response.status(status).json({
        error: status === 500 ? 'Внутрішня помилка сервера.' : error.message
    });
});

app.listen(port, () => {
    console.log(`Сервер запущено: http://localhost:${port}`);
});