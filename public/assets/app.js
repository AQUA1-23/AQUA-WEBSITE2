(() => {
 const btn=document.getElementById("verifyBtn"),msg=document.getElementById("message"),year=document.getElementById("year");
 if(year)year.textContent=new Date().getFullYear();
 const set=(id,value,ok=false)=>{const el=document.getElementById(id);if(el){el.textContent=value;el.classList.toggle("ok",ok)}};
 btn?.addEventListener("click",async()=>{
   btn.disabled=true;msg.className="message";msg.textContent="Contacting secure verification service…";
   set("networkState","CHECKING");set("sessionState","LOCKED");set("licenseState","LOCKED");
   try{
     const response=await fetch("/api/verify",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({})});
     const data=await response.json();
     if(!response.ok)throw new Error(data.message||"Verification service is not configured yet.");
     set("networkState","VERIFIED",true);set("sessionState","VERIFIED",true);set("licenseState","GENERATED",true);
     document.getElementById("keyValue").textContent=data.key;
     document.getElementById("keyBox").hidden=false;
     msg.textContent="Verification complete. Copy your license key.";
   }catch(e){msg.className="message error";msg.textContent=e.message||"Unable to verify right now.";set("networkState","NOT VERIFIED");}
   finally{btn.disabled=false}
 });
 document.getElementById("copyBtn")?.addEventListener("click",async()=>{
   const key=document.getElementById("keyValue").textContent;
   try{await navigator.clipboard.writeText(key);msg.textContent="License key copied."}catch{msg.textContent="Select and copy the key manually."}
 });
})();
