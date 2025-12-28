
const fruits=[]
//push-add 1 or more elements
fruits.push("mango","grapes","apple")
console.log(fruits)
//pop-removes last item/element
let fruit=fruits.pop()
//  alert(fruit)  pop up box
console.log(fruit)
console.log(fruits)

fruits.forEach(fruit=>{
        console.log(fruit)
    })

fruits.forEach((fruit,index)=>{
        console.log("Favourite fruit number "+(index+1)+": "+fruit)
    })

    //template literal syntax
    fruits.forEach((fruit,index)=>{
        console.log(`Favourite fruit number ${(index+1)} : ${fruit}`)
    })

    //map-transform each item
    //returns a new array
    const numbers=[1,2,3]
    const doubled=numbers.map(num=>num*2)
    console.log(doubled)
    const n=doubled.map(num=>num/2)
    console.log(n)

    //filter -keeps only matching items of a condition
    //returns new array
     const ages=[10,20,30,9,18]
     const adults=ages.filter(ages=>ages>=18)
     console.log(adults)

     const names=["jannet","Jayce","alice","bob"]
     const jnames=names.filter(names=>names.startsWith("j"))
     console.log(jnames)

     const names1=["jannet","Jayce","alice","bob"]
     const jnames1=names1.filter(names1=>names1.toLowerCase().startsWith("j"))
     console.log(jnames1)

     //find - finds the 1st matching item

const users=[
    {id:1,name:"john"},
    {id:2,name:"mary"},
    {id:2,name:"mary"}
]
users.forEach(user=>console.log(user.name))

for(let n of users){
        console.log(n.name)
    }


function organizeNumbers(arr){

}
console.log(organizeNumbers())


//find first matching item
const user=users.find(user=>user.id==2)
console.log(user)

//includes -check if value exits
const items=["pen","pencil","marker"]
    console.log(items.includes("pen"))

//    every-all items must match

const scores=[23,50,56,80,90]
const pass=scores.every(s=> s>=50)
console.log(pass)

//some- atleat one items match
const pass1=scores.some(s=> s>=50)
console.log(pass1)

//anybody failed
const failed=scores.some(s=> s<50)
console.log(failed)

//
const prices=[100,200.56,308.990,589,765,3765.98767]
let sum=0
prices.forEach(num => {
    sum += num;
});
console.log(sum)

const sum1=prices.reduce((total,price)=>total+price,0)
console.log(sum1.toFixed(2))

//sorting
const nums=[5,2,9]
console.log(nums.sort((a,b)=>a-b))

//slice
const letters=["a","b","c","d"]
console.log(letters.slice(1,3))

//splice - adds or removes
const animals=["cat","dog","rabbit"]
console.log(animals.splice(1,2))
console.log(animals)

//array destructuring
const [first,second,third]=animals
console.log(first)
console.log(second)

//array in objects
const books={
    title:"JS Guide",
    authors:["Alice","Rick"]
}
console.log(books.authors[0])

//object destructuring
//pulling values out of an object easily

const student={name:"marc",grade:"A"}
const{name,grade}=student
console.log(name)
console.log(grade)

//json -javascript object notation

const person={name:"harish",age:"18"}
console.log(person)
const jsonString=JSON.stringify(person)
console.log(jsonString)


const jsonObject=JSON.parse(jsonString)
console.log(jsonObject)

