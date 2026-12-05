const text1 = `
javascript is a programming language
and javascript is very popular
`;
const text2 = `
typescript is a programming language
and javascript can run in browser
`;

// 1-topshiriq -------------------------------------------------------------------
let set1 = new Set(text1.trim().split(/\s+/));
let set2 = new Set(text2.trim().split(/\s+/));
console.log(set1)
console.log(set2)

// 2-topshiriq -------------------------------------------------------------------

let set3 = new Set();
for (let el of set1) {
    if (set2.has(el)) {
        set3.add(el);
    }
}
console.log(set3);

// 3-topshiriq -------------------------------------------------------------------

let set4 = new Set();
for (let el of set1) {
    if (!set2.has(el)) {
        set4.add(el);
    }
}
console.log(set4);

// 4-topshiriq -------------------------------------------------------------------

let set5 = new Set();
for (let el of set2) {
    if (!set1.has(el)) {
        set5.add(el);
    }
}
console.log(set5);


