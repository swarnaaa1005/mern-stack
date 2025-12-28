console.log("Hello world")
document.write("Good morning class")

//variables

var name="Swarnna" //function or global scope
console.log(name)

var name="Swarna" 
console.log(name)

let age=23
console.log(age)

/*let age=23
console.log(age) ------error*/
age=25 //reassign allowed
console.log(age)

console.log(typeof(age)) 


const PI=3.14
console.log(typeof(PI))

//PI=3.145  error----const varia cannot be reassigned

const person={
    name:"swarnna",
    age:23
}
console.log(person)
console.log(person.name)
console.log(person.name="Bob") //individual properties -reassign

//hoisting---moving declaration to top
//var -hoisted and iitialized with undefined
console.log(x)//undefined
var x=5

/*reference error -hoisted but not initialized
console.log(y)
let y=10*/

let a=10, b=3 
console.log(a+b)
console.log(a-b)
console.log(a*b)
console.log(a/b)
console.log(a%b)

let c=5
console.log(++c)//pre-increment
//c=6
console.log(c--)//post decrement
console.log(c)

let n=10
n+=5
console.log(n)
n-=3 
console.log(n)
n*=2 
console.log(n)
n/=4 
console.log(n)

console.log(5=='5')
console.log(5==='5')//false strict->value and type
console.log(5!='6')
console.log(5!=='5')
console.log(5!='6')

//logical
//AND-&& OR-|| NOT-!

let isAdult=true
let hasticket=false
console.log(isAdult && hasticket)
console.log(isAdult || hasticket)
console.log(!hasticket)

//string
let greeting="Hello,"+"World"
console.log(greeting)

//ternary or conditional
let studentage=18
let canvote=studentage>=18? "YES":"NO"
console.log(canvote)
let sstudentage=10
let ccanvote=sstudentage>=18? "YES":"NO"
console.log(ccanvote)

//array
let arr1=[1,2,3]
console.log(arr1)

if (studentage >= 18) {
  console.log("You are an Adult.");
} else {
  console.log("You are a minor.");
}

//Grade calculator score=85 >=90A 75-89B 50-74C <50 Fail

let score=45
if(score>=90){
    console.log("Grade A");
}
else if(score>=75){
    console.log("Grade B");
} 
else if(score>=50){
    console.log("Grade C");
}
else {
    console.log("Fail");
}

//switch day=3
let day=3
switch(day){
    case 1:
        console.log("Sunday")
        break;
    case 2:
        console.log("Monday")
        break;
    case 3:
        console.log("Tuesday")
        break;
    case 4:
        console.log("Wednesday")
        break;
    case 5:
        console.log("Thursday")
        break;
    case 6:
        console.log("Friday")
        break;
    case 7:
        console.log("Saturday")
        break;
    default:
        console.log("Invalid")
    
}

//loops

for(let count=0;count<5;count++){
    console.log(count)
}

let d=0;
while(d<5){
    console.log(d) 
    d++ ; 
}
let e=0
do{
    console.log(e)
    e++
}while(e<5)

    //loops over keys in an object

    const person1={name:"Alice",age:24}
    for(let key in person1){
        console.log(key + ":" +person1[key])
    }

    const colors=["red","black","blue"]
    for( let k=0;colors[k];k++){
        console.log(k+ ":"+colors[k])
    }

    //for of
    //loops overiterable objects like strings and arrays

    for(let color of colors){
        console.log(color)
    }

    //functions
    function sayHello(){    //fun declaration
        console.log("Hello")
    }
    sayHello()          //fun call

    //fun -parameters and default values

    function greet(name="swarnna"){
        console.log("Hello,"+name)
    }
    greet("mj")

    function add(a,b){
        return a+b
    }
    let sum=add(5,10)
    console.log(sum)

    //fun expression

    const multiply=function(x,y){
        return x*y
    }
   console.log(multiply(4,6))

   //arrow fun
    const subtract=(a,b)=>{
        console.log(a-b)
    }
    subtract(10,5)

    const square=(a)=>{
        return a*a
    }
    console.log(square(5))

    const sq=(a)=>a**2
    console.log(sq(3))

    /*function show(){
        let msg="Hello"
    }
    console.log(msg)   */

    function show(){
        let msg="Hello"
        console.log(msg)
    }
    show()



