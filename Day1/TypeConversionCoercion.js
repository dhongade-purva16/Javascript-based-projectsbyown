// Type Conversion & Coercion

console.log("5"+ 2);    //    o/p:52
console.log("5" - 2);   //    o/p:3

// - forces numeric conversion.
// This behavior is called:Type Coercion

// TYPE CONVERSION

const ToNum = Number("376");
console.log(ToNum);

const ToString = String(635467);
console.log(ToString);

const ToBoolean = Boolean(1);
const toBoolean = Boolean(0);
console.log(ToBoolean,toBoolean);

console.log("");

console.log(typeof NaN);   //   o/p : Number
// Because internally JS treats NaN as a special numeric value.
// Example:console.log(0 / 0);

console.log("5" + 1); // "51"
console.log("5" - 1); // 4
console.log("5" * 2); // 10
console.log("5" / 5); // 1



