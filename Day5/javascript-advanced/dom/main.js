const para1=document.getElementById("main-para")
para1.textContent ="YOU HAVE BEEN HACKED!!!" //text content change-dynamically
//para1.innerText="YOU HAVE BEEN HACKED"
para1.innerHTML="<h2>YOU HAVE BEEN HACKED!!!<h2>"
para1.style.color="red"
para1.style.fontSize="36px"

const head=document.getElementsByTagName("h1")[0]
console.log(head)

head.classList.add("highlight")

para1.classList.remove("underline")


