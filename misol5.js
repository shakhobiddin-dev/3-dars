const messages = [
    { userId: 1, text: "Salom" },
    { userId: 2, text: "Hi" },
    { userId: 1, text: "Qalaysan?" },
    { userId: 3, text: "Hello" },
    { userId: 2, text: "Good" },
    { userId: 1, text: "Yaxshi" },
];

// 1-topshiriq -------------------------------------------------------------------
let map = new Map();
for (let el of messages) {
    if (map.has(el.userId)) {
        map.get(el.userId).push(el);
    } else {
        map.set(el.userId, [el]);
    }
}
// console.log(map);

// 3-topshiriq -------------------------------------------------------------------

let max = 0;
let user = 0;
for (const [key, val] of map) {
    if (max < val.length) {
        max = val.length;
        user = key
    }
}
// console.log(user);

// 4-topshiriq -------------------------------------------------------------------

let user2 = 0;
for (const [key, val] of map) {
    if (2 <= val.length) {
        console.log(key)
    }
}

// 2-topshiriq -------------------------------------------------------------------
// 5-topshiriq -------------------------------------------------------------------
// Shularni qilomadim