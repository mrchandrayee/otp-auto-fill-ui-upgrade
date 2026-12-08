function setupOtp(card){
 const group=card.querySelector(".otp-inputs");
 const inputs=[...group.querySelectorAll("input")];
 const feedback=card.querySelector(".feedback");
 const verify=card.querySelector(".verify-button");
 const premium=group.dataset.otp==="premium";
 function setFeedback(message,error=false){
  feedback.textContent=message;
  feedback.classList.toggle("error",error);
 }
 function resetSuccess(){
  card.classList.remove("success");
  setFeedback("");
 }
 inputs.forEach((input,index)=>{
  input.addEventListener("input",()=>{
   const digit=input.value.replace(/\\D/g,"").slice(-1);
   input.value=digit;
   input.classList.toggle("filled",!!digit);
   input.classList.remove("invalid");
   resetSuccess();
   if(digit&&index<inputs.length-1)inputs[index+1].focus();
   if(inputs.every(el=>el.value))setFeedback("Code entered. Ready to verify.");
  });
  input.addEventListener("keydown",event=>{
   if(event.key==="Backspace"&&!input.value&&index>0){inputs[index-1].focus();}
   if(event.key==="ArrowLeft"&&index>0){inputs[index-1].focus();}
   if(event.key==="ArrowRight"&&index<inputs.length-1){inputs[index+1].focus();}
  });
  input.addEventListener("paste",event=>{
   const pasted=(event.clipboardData||window.clipboardData).getData("text").replace(/\\D/g,"").slice(0,6);
   if(!pasted)return;
   event.preventDefault();
   pasted.split("").forEach((digit,i)=>{inputs[i].value=digit;inputs[i].classList.add("filled");});
   inputs[Math.min(pasted.length,5)].focus();
   resetSuccess();
   if(pasted.length===6)setFeedback("Code entered. Ready to verify.");
  });
 });
 verify.addEventListener("click",()=>{
  const code=inputs.map(input=>input.value).join("");
  if(code.length!==6){
   setFeedback("Please enter all 6 digits.",true);
   inputs.forEach(input=>input.classList.toggle("invalid",!input.value));
   inputs.find(input=>!input.value)?.focus();
   return;
  }
  // Demo-only verification: no server or real OTP validation is connected.
  card.classList.add("success");
  setFeedback("✓ Verification Complete!");
  verify.textContent=premium?"Verified Successfully":"Verified";
 });
 if(premium){
  card.querySelector(".resend-button").addEventListener("click",()=>{
   inputs.forEach(input=>{input.value="";input.classList.remove("filled","invalid");});
   card.classList.remove("success");
   verify.textContent="Verify & Continue";
   setFeedback("Demo: a new code would be sent here.");
   inputs[0].focus();
  });
 }
}
document.querySelectorAll(".otp-card").forEach(setupOtp);
