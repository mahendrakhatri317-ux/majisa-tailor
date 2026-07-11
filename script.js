/* ============================================================
   FILE : js/script.js
   MAJISA TAILORS - PREMIUM WEBSITE
============================================================ */

// =============================
// PRELOADER
// =============================

window.addEventListener("load", function () {

    const preloader = document.querySelector(".preloader");

    preloader.style.opacity = "0";

    preloader.style.visibility = "hidden";

});


// =============================
// STICKY HEADER
// =============================

window.addEventListener("scroll", function () {

    const header = document.querySelector(".header");

    if (window.scrollY > 80) {

        header.style.background = "#000";

        header.style.boxShadow = "0 10px 25px rgba(0,0,0,.4)";

    }

    else {

        header.style.background = "rgba(0,0,0,.55)";

        header.style.boxShadow = "none";

    }

});


// =============================
// MOBILE MENU
// =============================
const menuBtn = document.querySelector(".menu-btn");
const navbar = document.querySelector(".navbar");

menuBtn.addEventListener("click", () => {
    navbar.classList.toggle("active");
});

// =============================
// DARK MODE
// =============================

const themeBtn = document.querySelector(".theme-btn");

themeBtn.onclick = () => {

    document.body.classList.toggle("light-mode");

};

/*==============================
         TESTIMONIAL SECTION
==============================*/

const submitBtn = document.getElementById("submitReview");
const container = document.getElementById("reviewsContainer");

let reviews = JSON.parse(localStorage.getItem("reviews")) || [];

displayReviews();

submitBtn.addEventListener("click", function () {

    const name = document.getElementById("name").value.trim();
    const rating = document.getElementById("rating").value;
    const review = document.getElementById("review").value.trim();

    if(name === "" || review === ""){
        alert("Please fill all fields.");
        return;
    }

    const newReview = {
        name,
        rating,
        review,
        date: new Date().toLocaleDateString()
    };

    reviews.unshift(newReview);

    localStorage.setItem("reviews", JSON.stringify(reviews));

    displayReviews();

    document.getElementById("name").value = "";
    document.getElementById("review").value = "";
    document.getElementById("rating").value = "5";
});

function displayReviews(){

    container.innerHTML = "";

    reviews.forEach(item=>{

        const stars = "⭐".repeat(item.rating);

        container.innerHTML += `
        <div class="review-card">
            <h3>${item.name}</h3>
            <div class="stars">${stars}</div>
            <p>${item.review}</p>
            <div class="review-date">${item.date}</div>
        </div>
        `;
    });

}


// =============================
// SCROLL TO TOP
// =============================

const scrollBtn = document.querySelector(".scroll-top");

scrollBtn.onclick = () => {

    window.scrollTo({

        top:0,

        behavior:"smooth"

    });

};




// =============================
// COUNTER
// =============================

const counters = document.querySelectorAll(".counter-box h2");

counters.forEach(counter=>{

    let target = parseInt(counter.innerText);

    let count = 0;

    let speed = target / 120;

    function updateCounter(){

        if(count < target){

            count += speed;

            counter.innerText = Math.floor(count)+"+";

            requestAnimationFrame(updateCounter);

        }

        else{

            counter.innerText = target+"+";

        }

    }

    updateCounter();

});


// =============================
// REVEAL ANIMATION
// =============================

const observer = new IntersectionObserver((entries)=>{

    entries.forEach((entry)=>{

        if(entry.isIntersecting){

            entry.target.classList.add("show");

        }

    });

});

document.querySelectorAll("section").forEach((el)=>{

    el.classList.add("hidden");

    observer.observe(el);

});


// =============================
// APPOINTMENT FORM
// =============================

const form = document.querySelector("form");

if(form){

    form.addEventListener("submit",(e)=>{

        e.preventDefault();

        alert("Appointment Booked Successfully!");

        form.reset();

    });

}


// =============================
// GALLERY HOVER EFFECT
// =============================

const galleryItems = document.querySelectorAll(".gallery-item");

galleryItems.forEach(item=>{

    item.addEventListener("mouseenter",()=>{

        item.style.transform="scale(1.03)";

    });

    item.addEventListener("mouseleave",()=>{

        item.style.transform="scale(1)";

    });

});





// =============================
// YEAR
// =============================

console.log("MAJISA TAILORS WEBSITE LOADED SUCCESSFULLY");