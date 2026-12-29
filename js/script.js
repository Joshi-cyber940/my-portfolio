const menuBtn = document.querySelector(".menu-btn");
const mobileMenu = document.querySelector(".mobile-menu");

menuBtn.addEventListener("click", function(event) {

    event.stopPropagation();

    mobileMenu.classList.toggle("active");
});

document.addEventListener("click", function(event){

    
        mobileMenu.classList.remove("active");
    
});

//WHATSAPP CONFIGURATION

const whatsappNumber = "2348063512955"

//CONTACT FORM

const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function(e) {

    e.preventDefault();

    const name = document.getElementById("visitorName").value.trim();

    const email = document.getElementById("visitorEmail").value.trim();

    const subject = document.getElementById("visitorSubject").value;

    const message = document.getElementById("visitorMessage").value.trim();

    const whatsappMessage = 
    `Hello Joshua!
    
    My name is ${name}.
    
    Email: ${email}
    
    Subject: ${subject}
    
    Message:
    ${message}
    
    I found your portfolio and would love to connect with you.`;

    const whatsappURL = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`;

    window.open(whatsappURL, "_blank");
});