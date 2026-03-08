function sendMail() {
    let parms = {
        name: document.getElementById("Full Name").value,   // .value (not .Value)
        email: document.getElementById("Email Address").value,
        number: document.getElementById("Phone Number").value,
        text: document.getElementById("Email Subject").value,
    };

    // EmailJS function
    emailjs.send("service_iundfo7", "template_8nql8re", parms)
        .then(() => {
            alert("Email Sent!!");
        })
        .catch((err) => {
            console.error("Failed to send email:", err);
            alert("Failed to send email. Check console for details.");
        });
}

// Navbar toggle
let menu = document.querySelector('#menu-icon');
let navbar = document.querySelector('.navbar');

menu.onclick = () => {
    menu.classList.toggle('bx-x');
    navbar.classList.toggle('active');
};

// Scroll behavior
window.onscroll = () => {
    menu.classList.remove('bx-x');
    navbar.classList.remove('active');
};

window.addEventListener('scroll', () => {
    document.querySelector('nav').classList.toggle('window-scrolled', window.scrollY > 0);
});

// Typed.js animation
const typed = new Typed('.multiple-text', {
    strings: ['Frontend Developer', 'Backend Developer', 'Web Developer', 'Photographer'],
    typeSpeed: 80,
    backSpeed: 80,   // corrected spelling
    backDelay: 1200,
    loop: true,
});
