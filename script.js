const swiper = new Swiper(".portfolioSlider",{

loop:true,

spaceBetween:40,

slidesPerView:1,

autoplay:{
delay:3500
},

breakpoints:{

768:{
slidesPerView:2
},

1200:{
slidesPerView:3
}

}

})

const menuToggle = document.getElementById("menu-toggle")
const nav = document.getElementById("nav")

menuToggle.onclick = () => {

nav.classList.toggle("active")

}

gsap.registerPlugin(ScrollTrigger)

gsap.utils.toArray(".reveal").forEach(el => {

gsap.from(el,{

y:80,
opacity:0,
duration:1.2,

scrollTrigger:{
trigger:el,
start:"top 85%",
}

})

})