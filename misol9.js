const permissions = ["read", "write", "read", "delete", "update", "write", "read", "delete"];
const required = ["read", "write", "update"];

// 1-topshiriq va 2-topshiriq -------------------------------------------------------------------

let set = new Set(permissions);
// console.log(set)

// 3-topshiriq -------------------------------------------------------------------
for (const el of set) {
    if (required.includes(el)) {
        console.log("Mavjud permission:", el);
    } else {
        console.log("Mavjud bo'lmagan permission:", el);
    }
}

// 4-topshiriq va 5-topshiriq -------------------------------------------------------------------
for (const el of set) {
    if (!required.includes(el)) {
        console.log("Yetishmayotgan permission:", el);
    }
}
