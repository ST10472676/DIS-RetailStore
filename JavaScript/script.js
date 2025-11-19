/* =========================================================
   DIS RetailStore  |  script.js
   ST10472676 - Rofulufhela Unanne Munaka
   COMPLETE JAVASCRIPT FOR PART 3 – WEDE POE
   ========================================================= */

/*
 LIGHTBOX GALLERY (products.html)
*/

document.addEventListener("DOMContentLoaded", () => {
  const galleryImages = document.querySelectorAll(".gallery img");

  if (galleryImages.length > 0) {
    const lightbox = document.createElement("div");
    lightbox.id = "lightbox";
    document.body.appendChild(lightbox);

    galleryImages.forEach((img) => {
      img.addEventListener("click", () => {
        lightbox.classList.add("active");
        const imgClone = document.createElement("img");
        imgClone.src = img.src;

        // Clear previous content
        while (lightbox.firstChild) {
          lightbox.removeChild(lightbox.firstChild);
        }

        lightbox.appendChild(imgClone);
      });
    });

    lightbox.addEventListener("click", (e) => {
      if (e.target === lightbox) {
        lightbox.classList.remove("active");
      }
    });
  }
});

/*
PRODUCT SEARCH FILTER (products.html)
*/

function filterProducts() {
  const input = document.getElementById("searchInput");
  if (!input) return;

  const filter = input.value.toLowerCase();
  const items = document.querySelectorAll(".product-item");

  items.forEach((item) => {
    const text = item.textContent.toLowerCase();
    item.style.display = text.includes(filter) ? "" : "none";
  });
}

/*
ENQUIRY FORM VALIDATION + RESPONSE
*/

function validateEnquiryForm() {
  const form = document.getElementById("enquiryForm");
  if (!form) return false;

  const name = document.getElementById("ename");
  const email = document.getElementById("eemail");
  const product = document.getElementById("eproduct");
  const message = document.getElementById("emessage");

  
  if (name.value.trim() === "") {
    alert("Please enter your name.");
    return false;
  }

  if (!email.value.match(/^[^ ]+@[^ ]+\.[a-z]{2,3}$/)) {
    alert("Please enter a valid email address.");
    return false;
  }

  if (product.value === "") {
    alert("Please select a product or service.");
    return false;
  }

  if (message.value.trim().length < 10) {
    alert("Message must be at least 10 characters long.");
    return false;
  }

  // Success message
  alert(
    `Thank you, ${name.value}! Your enquiry for "${product.value}" has been received.\nWe will contact you shortly.`
  );

  form.reset();
  return false; 
}

/*
 CONTACT FORM VALIDATION + EMAIL SIMULATION
*/

function validateContactForm() {
  const form = document.getElementById("contactForm");
  if (!form) return false;

  const name = document.getElementById("cname");
  const email = document.getElementById("cemail");
  const subject = document.getElementById("csubject");
  const message = document.getElementById("cmessage");

  if (name.value.trim() === "") {
    alert("Please enter your name.");
    return false;
  }

  if (!email.value.match(/^[^ ]+@[^ ]+\.[a-z]{2,3}$/)) {
    alert("Please enter a valid email address.");
    return false;
  }

  if (subject.value.trim() === "") {
    alert("Please enter a subject.");
    return false;
  }

  if (message.value.trim().length < 10) {
    alert("Message must be at least 10 characters long.");
    return false;
  }

  // Success message = simulated email send
  alert(
    `Thank you, ${name.value}! Your message has been sent successfully.\nWe will get back to you soon.`
  );

  form.reset();
  return false; // stop page reload
}


