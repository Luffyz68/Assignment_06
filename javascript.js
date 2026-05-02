// script.js

const display = document.getElementById("display");
const history = document.getElementById("history");

function appendValue(value){
  display.value += value;
}

function clearDisplay(){
  display.value = "";
  history.innerText = "";
}

function deleteLast(){
  display.value = display.value.slice(0, -1);
}

function calculate(){

  try{

    let expression = display.value;

    let result = eval(expression);

    // show old calculation on top
    history.innerText = expression + " =";

    // show answer below
    display.value = result;

  }catch{

    display.value = "Error";

  }

}

function square(){

  try{

    let expression = display.value + "²";

    let result = Math.pow(eval(display.value), 2);

    history.innerText = expression + " =";

    display.value = result;

  }catch{

    display.value = "Error";

  }

}