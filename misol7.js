const text = "javascript";

// 1-topshiriq -------------------------------------------------------------------
let set = new Set();
for (const el of text) {
    set.add(el);
}
// console.log(set);

// 2-topshiriq -------------------------------------------------------------------
// console.log(set.size);

// 3-topshiriq -------------------------------------------------------------------

let set1 = new Set();
for (const el of text) {
    if (!set1.has(el)) {
        set1.add(el);
    } else {
        console.log(el);
        break;
    }
}

// 4-topshiriq -------------------------------------------------------------------

const text1 = "NajotTalim";

let set2 = new Set();
for (const el of text1) {
    if (!set2.has(el.toLowerCase())) {
        set2.add(el);
    }
}

console.log(set2);
