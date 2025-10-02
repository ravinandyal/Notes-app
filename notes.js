

var addNote = document.getElementById("addNote")
var deleteicon =
document.querySelector(".icon")
var addBtn =
document.querySelector("#addBtn")
var newNotes =
document.querySelector("#newNotes")
var taskinput = document.querySelector(".task")
var textinput = document.querySelector("#text")

var targetVar = null;



//add btn
addNote.addEventListener("click", function(){

document.querySelector(".addForm").style.display="block"

document.querySelector(".task").value=""

document.querySelector("#text").value=""


})


// cancel btn
deleteicon.addEventListener("click", function(){
  document.querySelector(".addForm").style.display="none"
  
 targetVar = null;
 console.log(targetVar)
 

    
})












 
addBtn.addEventListener("click", function(){


var task = taskinput.value

var text = textinput.value

 //add note
if(targetVar===null){

let d = document.createElement("div")
d.classList.add("myNote")
d.innerHTML=`<button class='editbtn'>✏️</button>
<button class='jsbtn'><i class="fa-solid fa-trash"></i></button>
<h2>${taskinput.value}</h2>
<p>${textinput.value}</p>
`
 newNotes.appendChild(d)
 
// add ನಂತರ display close ಆಗ್ಲಿ 
document.querySelector(".addForm").style.display="none"

// delete button 
d.querySelector(".jsbtn").addEventListener('click', function (){
  d.remove()
})

 
// edit btn
d.querySelector(".editbtn").addEventListener('click', function() {
  document.querySelector(".addForm").style.display="block"
 
task.value = d.querySelector("h2").textContent =  taskinput.value
   
text.value = d.querySelector("p").textContent 
= textinput.value

    targetVar = d 
    console.log(d)

   
})

} else {

  targetVar.querySelector("h2").textContent = taskinput.value;
  
targetVar.querySelector("p").textContent = textinput.value;

targetVar = null; 
console.log(targetVar) // null ಆಗುತ್ತೆ

// edit display off ಆಗುತ್ತೆ 
document.querySelector(".addForm").style.display="none"

}


})






