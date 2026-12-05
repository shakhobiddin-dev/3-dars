const users = [
    { id: 1, name: "Ali" },
    { id: 2, name: "Vali" },
    { id: 3, name: "Hasan" },
];
const orders = [
    { id: 101, userId: 1, amount: 500 },
    { id: 102, userId: 2, amount: 300 },
    { id: 103, userId: 1, amount: 700 },
    { id: 104, userId: 3, amount: 200 },
    { id: 105, userId: 1, amount: 100 },
];

// 1-topshiriq -------------------------------------------------------------------
let map = new Map();
for (let el of users) {
    map.set(el.id, el);
}

// console.log(map)

// 2-topshiriq -------------------------------------------------------------------
let order = new Map();
for (let el of orders) {
    if (order.has(el.userId)) {
        order.get(el.userId).push(el);
    } else {
        order.set(el.userId, [el]);
    }
}

// console.log(order);

// 3-topshiriq -------------------------------------------------------------------
for (let [key,val] of order) {
    // console.log(val.length)
}

// 4-topshiriq -------------------------------------------------------------------

let totalCost = new Map();
for (let el of orders) {
    totalCost.set(el.userId, totalCost.has(el.userId) ? totalCost.get(el.userId) + el.amount : el.amount);
}

console.log(totalCost)

// 5-topshiriq -------------------------------------------------------------------
// 6-topshiriq -------------------------------------------------------------------
// Shularni qilomadim

