// function sayHello(greet) {
//   console.log(greet);
// }
// sayHello("hello");

// function greet(name) {
//   console.log("hello" + name);
// }
// greet(" sarii");

// function add(a, b) {
//   return a+b;
// }
// let result =add(3, 4);
// console.log(result);

// function even(start,end) {
//   for (let i = start; i <= end; i++) {
//     if (i % 2 == 0) {
//       console.log(i);
//     }
//   }
// }

// even(1,10);

// function odd(start,end) {
//   for (let i = start; i >= end; i--) {
//     if (i % 2 != 0) {
//       console.log(i);
//     }
//   }
// }

// odd(1,10);

// function reverseStr(str) {
//     let empty="";
//     for(let i=str.length-1;i>=0;i--){
//         empty+=str[i];
//     }

//     console.log(empty);
// }
// reverseStr("pratik");



// fucntion expression

// const square= function (n) {
//     return(n*n);
// }
// let result=square(6);

// const multiply=(a,b)=>{
//    return a*b;
// }
// let result =multiply(8,2);
// console.log(result);

// const isPossitive =(num)=>{
//     if(num>=0){
//         return true; 
//     }
//     else{
//         return false;
//     }
// }

// let get = isPossitive(24);
// console.log(get);

const learn = function() {
    console.log(" i am learning javascript");
}

const reverseStr=(str)=>{
    let empty="";
    for(let i=str.length-1;i>=0;i--){
        empty+=str[i];
    }

    return(empty);
}
let get =reverseStr("pratik");
console.log(get);
