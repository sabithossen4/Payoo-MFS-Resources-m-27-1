document.getElementById('login-btn').addEventListener('click', function(event){
  event.preventDefault();
  const countNumber =document.getElementById("acount-number").value;
  const pin =document.getElementById("pin").value;
  const convertPin=parseInt(pin);
  if(countNumber.length===11){
    if(convertPin===1234){
      window.location.href="./main.html";
    }
    else{
      alert('pin thik nai');
    }
  }
  else{
    alert(' need valid acount  number')
  }

})