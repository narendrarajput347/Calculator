let display = document.querySelector("#display");
// let boxes = document.querySelectorAll(".box");

function appendValue(value){
    display.value+= value;
}

function calculate(){
    display.value = eval(display.value);
    // new thing to revise
}
function clearDisplay(){
    display.value="";
}
function deleteLast(){
    display.value = display.value.slice(0,-1);
}