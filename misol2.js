// 2. MAP — Studentlarni guruhlash
const students = [
    { id: 1, name: "Ali", group: "A", score: 85 },
    { id: 2, name: "Vali", group: "B", score: 72 },
    { id: 3, name: "Hasan", group: "A", score: 95 },
    { id: 4, name: "Husan", group: "B", score: 88 },
    { id: 5, name: "Aziz", group: "A", score: 65 },
    { id: 6, name: "Sardor", group: "B", score: 91 },
];

// 1-topshiriq -------------------------------------------------------------------

let groupStudents = new Map();
students.forEach((el) => {
    if (groupStudents.has(el.group)) {
        groupStudents.get(el.group).push(el);
    } else {
        groupStudents.set(el.group, [el]);
    }
});
console.log(groupStudents);

// 2-topshiriq -------------------------------------------------------------------
let groupId = new Map();
students.forEach((el) => {
    groupId.set(el.id, el);
});
// console.log(groupId);

// 3-topshiriq -------------------------------------------------------------------

let scoreA = [];
let scoreB = [];

for (let el of groupStudents.get("A")) {
    scoreA.push(el.score);
}
for (let el of groupStudents.get("B")) {
    scoreB.push(el.score);
}
console.log(
    (scoreA.reduce((total, el) => total + el, 0) / scoreA.length).toFixed(1),
);
console.log(
    (scoreB.reduce((total, el) => total + el, 0) / scoreA.length).toFixed(1),
);

// 4-topshiriq -------------------------------------------------------------------

console.log(Math.max(...scoreA));
console.log(Math.max(...scoreB));

// 5-topshiriq -------------------------------------------------------------------

let groupA = (
    scoreA.reduce((total, el) => total + el, 0) / scoreA.length
).toFixed(1);

let groupB = (
    scoreB.reduce((total, el) => total + el, 0) / scoreA.length
).toFixed(1);
console.log(groupA > groupB ? "group A" : "group B");

// 6-topshiriq -------------------------------------------------------------------
// Done
