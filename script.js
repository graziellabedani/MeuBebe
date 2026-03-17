
function scrollToSection(id){
document.getElementById(id).scrollIntoView({
behavior:'smooth'
});
}

function toggleMenu(){
const menu=document.getElementById('menu');

if(menu.style.display==='flex'){
menu.style.display='none';
}else{
menu.style.display='flex';
menu.style.flexDirection='column';
}
}

/* SCROLL ANIMATION */

function reveal(){

const reveals=document.querySelectorAll('.reveal');

for(let i=0;i<reveals.length;i++){

const windowHeight=window.innerHeight;
const elementTop=reveals[i].getBoundingClientRect().top;
const visible=100;

if(elementTop < windowHeight - visible){
reveals[i].classList.add('active');
}

}
}

window.addEventListener('scroll', reveal);
