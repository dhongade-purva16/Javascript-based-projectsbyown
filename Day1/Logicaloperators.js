// PRACTICE

let isloggedIn=true;
let SubScription=true;
console.log(isloggedIn && SubScription);

let hasEmailLogin=false;
let hasGoogleLogin=true;
console.log(hasEmailLogin || hasGoogleLogin);

let isBanned=true;
console.log(!isBanned);


let age=20;
let hasLicense=true;
console.log(age>=18 && hasLicense);


//IMPORTANT
// Ye React aur websites mein bohot use hota hai:
// default values
// fallback text
// user data handling
let username="";
console.log(username || "Guest");
console.log("purva"||"guest");

// Truthy and Falsy value very important 
// VERY IMPORTANT UNDERSTANDING 🧠
// || does NOT always return boolean.

// It returns: first truthy value
// OR
// last falsy value

// This is a BIG JavaScript concept.

// Example: console.log(0 || null || "" || "Hello");

// Output: Hello
// Because sab falsy the until "Hello".

// console.log(0||"purva"||null||"");

