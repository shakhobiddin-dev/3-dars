const visitors = [101, 102, 103, 101, 104, 102, 105, 103, 106, 101];

// 1-topshiriq -------------------------------------------------------------------
let set = new Set(visitors);
console.log(set);

// 2-topshiriq -------------------------------------------------------------------

// console.log(set.size);

// 3-topshiriq -------------------------------------------------------------------
let visitorCount = new Map();
for (let el of visitors) {
    visitorCount.set(el, visitorCount.has(el) ? visitorCount.get(el) + 1 : 1);
}
// console.log(visitorCount);

// 4-topshiriq -------------------------------------------------------------------

let map = new Map();
for (let [key, val] of visitorCount) {
    if (val > 1) {
        map.set(key, val);
    }
}
// console.log(map);

// 5-topshiriq -------------------------------------------------------------------

let map1 = new Map();
for (let [key, val] of visitorCount) {
    if (val == 1) {
        map1.set(key, val);
    }
}
// console.log(map1);

// 6-topshiriq -------------------------------------------------------------------

let user = 0;
let max = 0;
for (let [key, val] of visitorCount) {
    if (max < val) {
        max = val;
        user = key;
    }
}
// console.log(user, max);

// 7-topshiriq -------------------------------------------------------------------
// 7 va 3 topshiriqlar bir xil
let map2 = new Map();
for (let el of visitors) {
    map2.set(el, map2.has(el) ? map2.get(el) + 1 : 1);
}
// console.log(map2);
