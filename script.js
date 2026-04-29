// WhatsApp Booking Logic
document.getElementById('whatsappForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const name = document.getElementById('name').value;
    const phone = document.getElementById('phone').value;
    const service = document.getElementById('service').value;
    const notes = document.getElementById('notes').value;
    
    const whatsappNumber = "256787543387";
    
    const message = `*NEW BOOKING INQUIRY - TIMEOUT MBALWA*%0A%0A` +
                    `*Name:* ${name}%0A` +
                    `*Contact:* ${phone}%0A` +
                    `*Service:* ${service}%0A` +
                    `*Message:* ${notes}`;
    
    const waUrl = `https://wa.me/${whatsappNumber}?text=${message}`;
    window.open(waUrl, '_blank');
});

// Scroll to Top
const scrollBtn = document.getElementById("scrollTop");
window.onscroll = function() {
    if (document.body.scrollTop > 400 || document.documentElement.scrollTop > 400) {
        scrollBtn.style.display = "block";
    } else {
        scrollBtn.style.display = "none";
    }
};
scrollBtn.onclick = function() {
    window.scrollTo({top: 0, behavior: 'smooth'});
};