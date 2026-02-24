"use strict";
//why we need typescript
//1. typescript is a superset of javascript
//2. typescript is a statically typed language
//3. typescript is a compiled language
//4. typescript is a object oriented programming language
//5. typescript is a open source language
let value = "hello world";
//value=10; //it allows in js becuse js i dynamically typed language but not allowed in ts because ts is statically typed language
//in typescript we can specify the type of variable
//primitive types(string,number,boolean)
let names = "john";
let age = 30;
let isMarried = false;
console.log(names);
console.log(age);
console.log(isMarried);
//non primitive types(array,object)
let hobbies = ["reading", "writing", "coding"];
let person = { name: "john", age: 30 };
console.log(hobbies);
console.log(person);
//functions in typescript
function add(a, b) {
    return a + b;
}
console.log(add(10, 20));
let users = [
    { name: "john", age: 30, isMarried: false },
    { name: "jane", age: 25, isMarried: true },
    { name: "doe", age: 35, isMarried: false }
];
console.log(users);
let point = { x: 10, y: 20 };
console.log(point);
let employee = { name: "john", age: 30 };
console.log(employee);
//union types in typescript(used to define a variable that can hold multiple types)
let id = "123";
console.log(id);
id = 123;
console.log(id);
id = true;
console.log(id);
//type assertion in typescript(used to tell the compiler about the type of a variable)
let someValue = "hello world";
let strLength = someValue.length;
console.log(strLength);
let dog = { name: "tiger", breed: "german shepherd", sound: () => { return "woof"; } };
console.log(dog.sound());
//generics in typescript(used to create reusable components)
//generics allow us to create a component that can work with any data type and not restrict to one data type
function identity(arg) {
    return arg;
}
console.log(identity("hello world"));
console.log(identity(123));
console.log(identity(true));
//enums allow us to define a set of named constants that can be used in our code to make it more readable and maintainable
var HttpStatus;
(function (HttpStatus) {
    HttpStatus[HttpStatus["OK"] = 200] = "OK";
    HttpStatus[HttpStatus["BadRequest"] = 400] = "BadRequest";
    HttpStatus[HttpStatus["NotFound"] = 404] = "NotFound";
    HttpStatus[HttpStatus["InternalServerError"] = 500] = "InternalServerError";
})(HttpStatus || (HttpStatus = {}));
;
console.log(HttpStatus.OK);
console.log(HttpStatus.BadRequest);
console.log(HttpStatus.NotFound);
console.log(HttpStatus.InternalServerError);
// let userProfile:Partial<UserProfile>={name:"john"};
let userProfile = { name: "john" };
console.log(userProfile);
