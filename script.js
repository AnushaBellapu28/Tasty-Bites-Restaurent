const contactForm = document.getElementById("contactForm");

if(contactForm){
    contactForm.addEventListener("submit", function(e){
        e.preventDefault();
        alert("Message Sent Successfully!");
    });
}

const bookingForm = document.getElementById("bookingForm");

if(bookingForm){
    bookingForm.addEventListener("submit", function(e){
        e.preventDefault();
        alert("Table Booked Successfully!");
    });
}

function topFunction(){
    window.scrollTo({
        top:0,
        behavior:"smooth"
    });
}