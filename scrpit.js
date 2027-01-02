let b1=document.getElementById("btns1");
let b2=document.getElementById("btns2");
let b3=document.getElementById("btns3");
let b4=document.getElementById("btns4");
let s1=document.getElementById("dass");
let s2=document.getElementById("dsa");
let s3=document.getElementById("java");
let s4=document.getElementById("ddco");
let basic=document.getElementById("basic");
let bck=document.querySelectorAll("#back");
b1.addEventListener("click",()=>{
    basic.style.display="none";
    s1.style.display="block";
    s2.style.display="none";
    s3.style.display="none";
    s4.style.display="none";

})
b2.addEventListener("click",()=>{
    basic.style.display="none";
    s1.style.display="none";
    s2.style.display="block";
    s3.style.display="none";
    s4.style.display="none";
})
b3.addEventListener("click",()=>{
    basic.style.display="none";
    s1.style.display="none";
    s2.style.display="none";
    s3.style.display="block";
    s4.style.display="none";
})
b4.addEventListener("click",()=>{
    basic.style.display="none";
    s1.style.display="none";
    s2.style.display="none";
    s3.style.display="none";
    s4.style.display="block";
})
bck.forEach((btn)=>{
    btn.addEventListener("click",()=>{
    basic.style.display="block";
    s1.style.display="none";
    s2.style.display="none";
    s3.style.display="none";
    s4.style.display="none";
});
});
