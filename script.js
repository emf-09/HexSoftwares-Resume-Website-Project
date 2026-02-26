function donateNow(){
alert("Thank you for supporting animals!");
}

function donation(amount){
alert("Thank you for donating $" + amount);
}

function adopt(){
alert("Thank you for choosing adoption! We will contact you soon.");
}

document.getElementById("contactForm").addEventListener("submit", function(e){

e.preventDefault();

alert("Your message has been sent successfully!");

this.reset();

});