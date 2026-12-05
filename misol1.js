// 1. MAP — Mahsulotlar ombori
const products = [
    { id: 1, name: "iPhone 15", category: "phone", price: 900, quantity: 5 },
    { id: 2, name: "Samsung S24", category: "phone", price: 800, quantity: 3 },
    {
        id: 3,
        name: "MacBook Air",
        category: "laptop",
        price: 1200,
        quantity: 2,
    },
    {
        id: 4,
        name: "Lenovo ThinkPad",
        category: "laptop",
        price: 1000,
        quantity: 4,
    },
    { id: 5, name: "AirPods", category: "accessory", price: 200, quantity: 10 },
];

// 1-topshiriq -------------------------------------------------------------------
let productMap = new Map();
products.forEach((product) => {
    productMap.set(product.id, product);
});
console.log(productMap);

// 2-topshiriq -------------------------------------------------------------------
function getProduct(id) {
    return productMap.get(id);
}

console.log(getProduct(3));

// 3-topshiriq -------------------------------------------------------------------

let obj = {};

for (let i = 0; i < productMap.size; i++) {
    let item = productMap.get(i + 1).category;
    obj[item] = (obj[item] || 0) + productMap.get(i + 1).quantity;
}
console.log(obj);

// 4-topshiriq -------------------------------------------------------------------

let obj1 = {};

for (let i = 0; i < productMap.size; i++) {
    let item = productMap.get(i + 1).category;
    obj1[item] =
        (obj1[item] || 0) +
        productMap.get(i + 1).quantity * productMap.get(i + 1).price;
}
console.log(obj1);

// 5-topshiriq -------------------------------------------------------------------

console.log(Math.max(...Object.values(obj1)));

// 6-topshiriq -------------------------------------------------------------------

let categoryProducts = new Map();
products.forEach((product) => {
    if (categoryProducts.has(product.category)) {
        categoryProducts.get(product.category).push(product.name);
    } else {
        categoryProducts.set(product.category, [product.name]);
    }
});
console.log(categoryProducts);
