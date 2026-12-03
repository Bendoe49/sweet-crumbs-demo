
// SWEET CRUMBS WEBSITE

// Update copyright year
document.getElementById("year").textContent =
    new Date().getFullYear();

// WhatsApp contact configuration
// Replace this demo number with the real business number
const whatsappNumber = "08103857607";

const whatsappLink = document.getElementById("whatsapp-link");

whatsappLink.href =
    `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
        "Hello! I would like to make an enquiry about your bakery products."
    )}`;
