document.writeln("Javascript Refresher Session")
const marks=[45,78,90,32,56,88,60]
const pass=marks.filter(p=>p>=50)
console.log(pass)
const add=pass.map(f=>f+5)
console.log(add)

const salaries=[20000,35000,50000,12000,45000]
const sal=salaries.map(s=>{
    if(s<25000){
        return(1.2*s)
    }
    else if(s>=25000 && s<=40000){
        return(1.1*s)
    }
    else{
        return(1.05*s)
    }
})
console.log(salaries)
console.log(sal)