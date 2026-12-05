const sales = [
    { userId: 1, productId: 101, amount: 500 },
    { userId: 2, productId: 102, amount: 300 },
    { userId: 1, productId: 103, amount: 700 },
    { userId: 3, productId: 101, amount: 200 },
    { userId: 2, productId: 103, amount: 400 },
    { userId: 1, productId: 101, amount: 600 },
];

// 1-topshiriq -------------------------------------------------------------------

let salesMap = new Map();
for (let el of sales) {
    salesMap.set(el.userId, salesMap.has(el.userId) ? salesMap.get(el.userId) + el.amount : el.amount);
}
// console.log(salesMap);

// 2-topshiriq -------------------------------------------------------------------

let max = 0;
let user = null;
for (let el of salesMap) {
    if (max < el[1]) {
        max = el[1];
        user = el[0];
    }
}

// console.log(user, max);

// 3-topshiriq -------------------------------------------------------------------

let productCount = new Map();
for (let el of sales) {
    productCount.set(el.productId, productCount.has(el.productId) ? productCount.get(el.productId) + 1 : 1);
}

// console.log(productCount);

// 4-topshiriq -------------------------------------------------------------------

let count = 0;
let product = null;
for (let el of productCount) {
    if (count < el[1]) {
        count = el[1];
        product = el[0];
    }
}

// console.log(product, count);

// 5-topshiriq -------------------------------------------------------------------

// Shuni qilomadim