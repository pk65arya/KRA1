//why we need typescript
//1. typescript is a superset of javascript
//2. typescript is a statically typed language
//3. typescript is a compiled language
//4. typescript is a object oriented programming language
//5. typescript is a open source language

let value="hello world";
//value=10; //it allows in js becuse js i dynamically typed language but not allowed in ts because ts is statically typed language


//in typescript we can specify the type of variable

//primitive types(string,number,boolean)
let names:string="john";
let age:number=30;
let isMarried:boolean=false;

console.log(names);
console.log(age);
console.log(isMarried);

//non primitive types(array,object)
let hobbies:string[]=["reading","writing","coding"];
let person:{name:string,age:number}={name:"john",age:30};
console.log(hobbies);
console.log(person);

//functions in typescript

function add(a:number,b:number):number{
  return a+b;
}

console.log(add(10,20));

//interfaces in typescript(used to define the structure of an object)
//its mainly used for dto(data transfer object) api response or request body

interface User{
  name:string;
  age:number;
  isMarried:boolean;
}
let users:User[]=[
  {name:"john",age:30,isMarried:false},
  {name:"jane",age:25,isMarried:true},
  {name:"doe",age:35,isMarried:false}
]

console.log(users);

//type alias in typescript(used to define a custom type)
//used to define reusable types

  type Point={
    x:number;
    y:number;
  }

  let point:Point={x:10,y:20};
  console.log(point);

  //optional properties in typescript

  interface Employee{
    name:string;
    age:number;
    department?:string; //optional property
  }

  let employee:Employee={name:"john",age:30};
  console.log(employee);


  //union types in typescript(used to define a variable that can hold multiple types)

  let id:string|number|boolean="123";
  console.log(id);
  id=123;
  console.log(id);
  id=true;
  console.log(id);

  //type assertion in typescript(used to tell the compiler about the type of a variable)

  let someValue:string="hello world";
  let strLength:number=(someValue as string).length;
  console.log(strLength);

  //extending interfaces in typescript

  interface Animal{
    name:string;
    sound():string
  }


  interface Dog extends Animal{
    breed:string;
  } 

  let dog:Dog={name:"tiger",breed:"german shepherd",sound:()=>{return "woof"}};

  console.log(dog.sound());

  //generics in typescript(used to create reusable components)
  //generics allow us to create a component that can work with any data type and not restrict to one data type

  function identity<T> (arg:T):T{
    return arg;
  }

  console.log(identity<string>("hello world"));
  console.log(identity<number>(123));
  console.log(identity<boolean>(true));


  //enums allow us to define a set of named constants that can be used in our code to make it more readable and maintainable
  enum HttpStatus{
    OK=200,
    BadRequest=400,
    NotFound=404,
    InternalServerError=500
  };

  console.log(HttpStatus.OK);
  console.log(HttpStatus.BadRequest);
  console.log(HttpStatus.NotFound);
  console.log(HttpStatus.InternalServerError);

  //utility types in typescript(used to manipulate types)
  //Partial<T> makes all properties of T optional
  interface UserProfile{
    name:string;
    age:number;
    email:string;
  }

  
  let userProfile:Partial<UserProfile>={name:"john"};
  console.log(userProfile);

  //Required<T> makes all properties of T required
  interface UserProfile2{
    name:string;
    age:number;
    email:string;
  }

  let userProfile2:Required<UserProfile2>={name:"john",age:30,email:"private"};
  console.log(userProfile2); 

  //Readonly<T> makes all properties of T readonly
  interface UserProfile3{
    name:string;
    age:number;
    email:string;
  }  

  let userProfile3:Readonly<UserProfile3>={name:"john",age:30,email:"private"};
  console.log(userProfile3);
  //userProfile3.name="doe"; //error because name is readonly 
  

  //modules in typescript(used to organize code into reusable components)
  //modules allow us to split our code into smaller files and import them when needed 

    

