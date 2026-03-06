const API="http://127.0.0.1:8000"

function bookSlot(){

let name=document.getElementById("name").value
let email=document.getElementById("email").value
let slot=document.getElementById("slot").value

fetch(API+"/book/",{
method:"POST",
headers:{
"Content-Type":"application/json"
},
body:JSON.stringify({
name:name,
email:email,
slot_time:slot
})
})

.then(res=>res.json())
.then(data=>{
alert(data.message)
loadBookings()
})

}

function loadBookings(){

fetch(API+"/bookings/")
.then(res=>res.json())
.then(data=>{

let list=document.getElementById("bookingList")
list.innerHTML=""

data.forEach(b=>{
let li=document.createElement("li")
li.innerText=b.name+" - "+b.slot_time
list.appendChild(li)
})

})

}

loadBookings()