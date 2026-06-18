// Counter Program 

const decreasebtn = document.getElementById("decreasebtn")
const resetbtn = document.getElementById("resetbtn")
const increasebtn = document.getElementById("increasebtn")
const Numbero0 = document.getElementById("Numbero0")


let count = 0;

increasebtn.onclick = function () {
count++; 
Numbero0.textContent = count;
console.log(count);
}

decreasebtn.onclick = function () {
count--; 
Numbero0.textContent = count;
console.log(count);
}

resetbtn.onclick = function () {
count = 0; 
Numbero0.textContent = count;
console.log(count);

}




