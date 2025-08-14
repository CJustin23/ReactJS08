const merge = (obj1, obj2) => {
    return Object.assign(Object.assign({}, obj1), obj2);
};
const result = merge({ id: 1 }, { name: "huy" });
console.log(result);
