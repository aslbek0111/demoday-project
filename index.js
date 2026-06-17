// register1
let btn = document.querySelector("#button")
let form = document.querySelector("#form1")
let p = document.querySelector("#p")
let email = document.querySelector("#email")
let password = document.querySelector("#password")



form.addEventListener("submit" , (e)=>{
     e.preventDefault()

     let email = document.querySelector("#email").value
     let password = document.querySelector("#password").value
     let correctEmail = "jablonnabiyev@gmail.com"
     let correctPassword = "1234"


    

     if(email === correctEmail && password === correctPassword){
        window.location.href = "./main.html"
     }else{

        p.textContent = "Parol yoki Login notogri"
        p.style.color = "red"

     }



})












