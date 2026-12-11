const form=document.getElementById("registrationForm");
const message=document.getElementById("formMessage");
const reason=document.getElementById("alasan");
const counter=document.getElementById("reasonCounter");
const modal=document.getElementById("successModal");

reason.addEventListener("input",()=>{
  if(reason.value.length>500) reason.value=reason.value.slice(0,500);
  counter.textContent=reason.value.length+"/500 karakter";
});

form.addEventListener("submit",(event)=>{
  event.preventDefault();
  message.textContent="";
  const nama=document.getElementById("nama").value.trim();
  const nim=document.getElementById("nim").value.trim();
  const email=document.getElementById("email");
  const prodi=document.getElementById("prodi").value;
  const alasan=reason.value.trim();

  if(!nama||!nim||!email.value.trim()||!prodi||!alasan){
    message.textContent="Semua kolom wajib diisi sebelum formulir dikirim.";
    const firstMissing=[...form.querySelectorAll("input,select,textarea")].find(el=>!el.value.trim());
    if(firstMissing) firstMissing.focus();
    return;
  }
  if(nama.length<3){message.textContent="Nama lengkap minimal terdiri dari 3 karakter.";document.getElementById("nama").focus();return;}
  if(!email.validity.valid){message.textContent="Masukkan alamat email dengan format yang benar.";email.focus();return;}
  if(alasan.length<10){message.textContent="Alasan bergabung minimal 10 karakter.";reason.focus();return;}

  document.getElementById("successText").textContent=`Terima kasih, ${nama}. Data pendaftaran untuk program studi ${prodi} telah berhasil diproses pada demo ini.`;
  modal.hidden=false;
  form.reset();
  counter.textContent="0/500 karakter";
});

document.getElementById("closeModal").addEventListener("click",()=>{modal.hidden=true;});
modal.addEventListener("click",(event)=>{if(event.target===modal)modal.hidden=true;});
document.getElementById("menuToggle").addEventListener("click",()=>document.querySelector("nav").classList.toggle("open"));
document.querySelectorAll("nav a").forEach(link=>link.addEventListener("click",()=>document.querySelector("nav").classList.remove("open")));
