/* =========================================
   MOBILE MENU
========================================= */

const menuButton = document.getElementById("menuButton");
const navigation = document.getElementById("navigation");

menuButton.addEventListener("click", function () {

    navigation.classList.toggle("mobile-active");

});


/* =========================================
   TEST SEARCH
========================================= */

const testSearch = document.getElementById("testSearch");
const testCards = document.querySelectorAll(".test-card");

testSearch.addEventListener("input", function () {

    const searchValue =
        this.value.toLowerCase().trim();

    testCards.forEach(function (card) {

        const cardText =
            card.textContent.toLowerCase();

        if (cardText.includes(searchValue)) {

            card.style.display = "block";

        } else {

            card.style.display = "none";

        }

    });

});


/* =========================================
   LEAD FORM
========================================= */

const leadForm =
    document.getElementById("leadForm");

const formMessage =
    document.getElementById("formMessage");


leadForm.addEventListener("submit", function (event) {

    event.preventDefault();


    const formData =
        new FormData(leadForm);


    const name =
        formData.get("name");

    const phone =
        formData.get("phone");

    const email =
        formData.get("email");

    const location =
        formData.get("location");

    const service =
        formData.get("service");

    const date =
        formData.get("date");

    const time =
        formData.get("time");

    const message =
        formData.get("message");


    /* ---------------------------------
       BASIC PHONE VALIDATION
    --------------------------------- */

    const phonePattern =
        /^[0-9+\-\s()]{10,16}$/;


    if (!phonePattern.test(phone)) {

        formMessage.style.color = "#d93025";

        formMessage.textContent =
            "Please enter a valid mobile number.";

        return;

    }


    /* ---------------------------------
       TEMPORARY LEAD OBJECT
       
       Later this will be sent to
       your backend/database.
    --------------------------------- */

    const lead = {

        name: name,

        phone: phone,

        email: email,

        location: location,

        service: service,

        preferredDate: date,

        preferredTime: time,

        message: message,

        submittedAt:
            new Date().toISOString()

    };


    console.log(
        "New Lead:",
        lead
    );


    /* ---------------------------------
       SUCCESS MESSAGE
    --------------------------------- */

    formMessage.style.color = "#087f8c";

    formMessage.innerHTML =
        `
        Thank you, ${name}!<br>
        Your enquiry has been received.
        Our team will contact you soon.
        `;


    /* ---------------------------------
       RESET FORM
    --------------------------------- */

    leadForm.reset();


});


/* =========================================
   DATE VALIDATION
========================================= */

const dateInput =
    document.querySelector(
        'input[name="date"]'
    );


const today =
    new Date().toISOString().split("T")[0];


dateInput.min = today;