const partialUpdate = (obj, updates) => {
    return Object.assign(Object.assign({}, obj), updates);
};
const obj = {
    id: 0,
    name: "Nguen Van A",
};
const updated = partialUpdate(obj, { name: "Nguyen Van B" });
console.log(updated);
