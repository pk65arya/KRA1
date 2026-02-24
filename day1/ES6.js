//let vs const
//Arrow functions
//template literals
//Destructuring
//Spread & Rest operators
//Default parameters
//Modules(import/export)


//let vs const(and why not var)

//problem with var is it is a function scoped not blocked scope

function test(){
  if(true){
    var x=10;
  }
  console.log(x); //10 
}


//let (blocked scope)

function test1(){
  if(true){
    let x=10;
  }

  console.log(x);//its give reference error as it is blocked scope its make sure that it is not acces outside the block
}

//const (blocked scoped but cannot be reassign)

const name="pradeep";
    name="pankaj"; //it gives error because we cannot reassign the const

    //important point regarding const is it is not make objects immutable
    const user={name:"pradeep"};
    user.name="pankaj"; //here it allowed to change the name 

    // we have to always use const by Default ,we use let only when reassignment is needed and in modern js we never try to use var


// Arrow functions: it is shorter and clear But they don't have their own this

//simple function
  function sum(a,b){
    return a+b; 
  }
//arrow (here we explicitly return a+b)
const sum1=(a,b)=>{
  return a+b;
}  
//arrow (here we implicitly return a+b)

 const sum2=(a,b)=>a+b;

//arrow function don't have their own this

const user1={
  name:"pradeep",
 greet:function(){
        console.log(`hello ${this.name}`) //output:hello pradeep because it is a normal function 
  }
}

const user2={
  name:"pradeep",
  greet:()=>{
    console.log(`hello ${this.name}`) //output:hello undefined becuse arrow function do not have their own this
  }
}


//template literals 

//older way 

const na='pk';

console.log("hello" +na);//output:hello pk

//using template literals 
const naa='pk';
console.log(`hello ${naa}`) //instead of using + we use template literals to write multiples line

//destructuring (its help in finding the exact fields in easier way in nested objects or simple objects)

const da={
  names:"pradeep",
  age:26,
  add:{
    city:"patna"
  }
};

const {names,age,add:{city}}=da;
console.log(city);//output :patna

//array destructuring

const arr=[10,12,15];
const [first,sec]=arr;
console.log(sec);//output :12 

//spread and rest operators

//spread(its expand the value)

const a=[1,2];
const b=[...a,3,4];
console.log(b);//output:[1,2,3,4] beacuse in spread its expand the values

const u={
  name:"pradeep",
}

const uu={...u,age:30};
console.log(uu.age); //output:30 as its copy the object safely


//rest (it collects the remaining value)

function sum(...numbers){
  return numbers.length;
}

console.log(sum(1,2,3));//output=3 as we pass three numbers as a arguments so its find the length 


////defaults parameter

function greet(name="Guest"){
  console.log(`hello ${name}`); //output:hello guest we assign name as Guest by default
}


////Modules (export and import)

//Math.js (export)
  export const add=(a,b)=>a+b;

  export default function su(a,b){
    return a+b;
  }

  //import

  import {add} from "Math.js"; //for normal export
 
  import add from 'Math.js';//for default export











   
