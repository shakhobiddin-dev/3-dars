const groupA = ["Ali", "Vali", "Hasan", "Sardor", "Aziz"];
const groupB = ["Vali", "Hasan", "Jasur", "Sardor", "Bekzod"];

// 1-topshiriq -------------------------------------------------------------------
let set = new Set();
for (let a of groupA) {
    for (let b of groupB) {
        if (a == b) {
            set.add(a);
        }
    }
}

// console.log(set);

// 2-topshiriq -------------------------------------------------------------------

let set1 = new Set(groupA);
for (let el of groupB) {
    if (set1.has(el)) {
        set1.delete(el);
    }
}
// console.log(set1);

// 3-topshiriq -------------------------------------------------------------------

let set2 = new Set(groupB);
for (let el of groupA) {
    if (set2.has(el)) {
        set2.delete(el);
    }
}
// console.log(set2);

// 4-topshiriq -------------------------------------------------------------------

let set3 = new Set();

for (let el of groupA.concat(groupB)) {
    set3.add(el);
}
console.log(set3);

// 5-topshiriq -------------------------------------------------------------------
// Done