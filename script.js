const userForm = document.getElementById("userForm");

const nameInput = document.getElementById("name");

const ageInput = document.getElementById("age");

const greeting = document.getElementById("greeting");

const months = document.getElementById("months");

const ageMessage = document.getElementById("ageMessage");

const quoteList = document.getElementById("quoteList");

const clearButton = document.getElementById("clearButton");


// STEP 2: Create a function for motivational quotes

function displayQuotes() {

    const quote = "Keep learning and never give up!";

    // Remove old quotes
    quoteList.innerHTML = "";

    // Display quote five times using a loop
    for (let i = 1; i <= 5; i++) {

        const li = document.createElement("li");

        li.textContent = ${i}. ${quote};

        quoteList.appendChild(li);

    }

}


// STEP 3: Create a function for personalised greeting

function displayUser(name, age) {

    // Display personalised greeting
    greeting.textContent = Hello ${name}! Welcome to your webpage.;

    // Calculate age in months
    const ageInMonths = age * 12;

    months.textContent =
        Your age in months is ${ageInMonths} months.;


    // STEP 4: Check age using if...else

    if (age >= 18) {

        ageMessage.textContent =
            "You are 18 or older. You can access adult content.";

    } else {

        ageMessage.textContent =
            "You are under 18. You cannot access adult content.";

    }

}


// STEP 5: Handle form submission

userForm.addEventListener("submit", function(event) {

    // Prevent page from refreshing
    event.preventDefault();

    // Get user information
    const name = nameInput.value.trim();

    const age = Number(ageInput.value);


    // Validate user information
    if (name === "" || !Number.isInteger(age) ||
        age < 1 || age > 120) {

        alert("Please enter a valid name and age.");

        return;

    }


    // STEP 6: Save information in localStorage

    localStorage.setItem("userName", name);

    localStorage.setItem("userAge", age);


    // Display information
    displayUser(name, age);

    alert("Your details have been saved successfully!");

});


// STEP 7: Retrieve saved information

function loadSavedDetails() {

    const savedName = localStorage.getItem("userName");

    const savedAge = localStorage.getItem("userAge");


    if (savedName !== null && savedAge !== null) {

        nameInput.value = savedName;

        ageInput.value = savedAge;

        displayUser(savedName, Number(savedAge));

    }

}


// STEP 8: Clear saved information

clearButton.addEventListener("click", function() {

    localStorage.removeItem("userName");

    localStorage.removeItem("userAge");

    userForm.reset();

    greeting.textContent = "";

    months.textContent = "";

    ageMessage.textContent = "";

});


// STEP 9: Run functions when page loads

displayQuotes();

loadSavedDetails();