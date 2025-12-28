array=[1,"hello",false]
console.log(array)

const nested=[[1,2],[3,4]]
for(let n of nested){
        console.log(n)
    }
    console.log(nested[0])
    console.log(nested[0][1])
    console.log(nested[1][0])

    let names=["john","doe","alan"]
    names[0]="John"
    console.log(names)
    console.log(names.length)

    //empty array

    let newarr=[]
    let newarr1= new Array()

    //Array methods
    //for each----callback fun
    const fruits=["apple","mango","grapes"]
    fruits.forEach(fruit=>{
        console.log(fruit)
    })

    const numbers=[1,2,3,4,5]
    numbers.forEach(num=>{
        console.log(num*2)
    })