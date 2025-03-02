document.getElementById("add-money").addEventListener("click", function(event){
  event.preventDefault();
  const pin=document.getElementById("pin").value;
  const convertedPin = parseInt(pin);
  const amount=document.getElementById("amount").value;
  const convertedAmount =parseFloat(amount);
  const mainBalanc=document.getElementById("main-balance").innerText;
  const convertedMeainBalance=parseFloat(mainBalanc);
  if(amount&& pin){
    if(convertedPin===1234){
      sum= convertedMeainBalance+convertedAmount;
      document.getElementById("main-balance").innerText = sum;  
    }
    else{
      alert("enter valid pin")
    }
  }
  else{
    alert("enter amount")
  }
})