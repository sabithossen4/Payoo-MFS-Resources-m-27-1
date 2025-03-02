document.getElementById('add-money').addEventListener('click', function (event){
  event.preventDefault();
  const amount = document.getElementById("amount").value; 
  const convertAmount = parseFloat(amount);
  const pin = document.getElementById("pin").value;
  const convertedPin=parseInt(pin);
  const mainBalanc=document.getElementById("main-balance").innerText;
  const convertedMainbalance=parseFloat(mainBalanc);
   
  if(convertedPin===1234) {
    const sum=convertedMainbalance +convertAmount;
    document.getElementById("main-balance").innerText =sum;
  }
  else{
    console.log("pin shotik na")
  }
})