const predicate = (num) => {
    return (num > 10);
};
const check = (array) => {
    for (let i of array) {
        if (typeof i === "number" && i % 2 == 0 && predicate(i)) {
            return i;
        }
    }
    return undefined;
};
console.log(check([1, 3, 5, 12, 6]));
