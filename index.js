const express = require('express');
const app = express();

app.use(express.json()); // JSON

//  инфа
let products = [
    { id: 1, title: "Phone", price: 1200, inStock: true },
    { id: 2, title: "Laptop", price: 3500, inStock: true },
    { id: 3, title: "Headphones", price: 400, inStock: false }
];

// 1. смотреть продукты

app.get('/products', (req, res) => {
    res.send(products);
});

// 2. поиск по ойди
app.get('/products/:id', (req, res) => {
    const product = products.find(p => p.id === parseInt(req.params.id));
    if (!product) return res.status(404).send("Topilmadi!");
    res.send(product);
});

// 3. добавка
app.post('/products', (req, res) => {
    const newProduct = {
        id: products.length + 1,
        title: req.body.title,
        price: req.body.price,
        inStock: req.body.inStock
    };
    products.push(newProduct);
    res.status(201).send(newProduct);
});

// 4.депнуть инфу
app.put('/products/:id', (req, res) => {
    const product = products.find(p => p.id === parseInt(req.params.id));
    if (!product) return res.status(404).send("Topilmadi!");

    product.title = req.body.title;
    product.price = req.body.price;
    product.inStock = req.body.inStock;

    res.send(product);
});

// 5. депнуть и больше не увидеть

app.delete('/products/:id', (req, res) => {
    products = products.filter(p => p.id !== parseInt(req.params.id));
    res.send({ message: "O'chirildi!" });
});

app.listen(3000, () => console.log("Server 3000-portda yondi!"));