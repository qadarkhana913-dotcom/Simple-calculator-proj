const display =document.getElementById("display");
function appendToDisplay(inpuut){
display.value += inpuut;
}
function clearDisplay(){
   display.value ="";
}
function calculate(){
  try{
    display.value=eval(display.value);
  }catch(error){
display.value="error";
  }
  

  
}