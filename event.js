let currentIndex = 0;
const images = document.querySelectorAll('.carousel-image');
function showSlide(index){
    images.forEach((image,i) => {
        image.classList.remove('active');
        if(i === index){
            image.classList.add('active');
        }
    });
    
}
function nextSlide() {
    currentIndex = (currentIndex + 1) % images.length;
    showSlide(currentIndex);
}

function prevSlide(){
    currentIndex = (currentIndex - 1 + images.length) % images.length;
         showSlide(currentIndex);
    }
     //Add Event Listeners
     document.querySelector('.next').addEventListener('click', nextSlide);
     document.querySelector('.prev').addEventListener('click', prevSlide);
     setInterval(nextSlide,4000);


     /*
     function playMusic(){
     document.getElementById("bgMusic").play();
     }*/




