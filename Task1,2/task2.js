const artirmaBtn = document.querySelector(".artirma");
const azaltmaBtn = document.querySelector(".azaltma");
const sifirlaBtn = document.querySelector(".sifirla");
const neticeSpan = document.querySelector(".netice");

let sayi = 0;
artirmaBtn.addEventListener("click", () => {
    sayi++
    neticeSpan.innerText = sayi;
})

azaltmaBtn.addEventListener("click", () => {
    sayi--
    neticeSpan.innerText = sayi;
})

sifirlaBtn.addEventListener("click", ()=> {
    sayi = 0
    neticeSpan.innerText = sayi;
})