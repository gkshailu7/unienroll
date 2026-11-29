
// 1. NAVIGATION BETWEEN PAGES

function showPage() {
    let page = location.hash.replace("#", "") || "home";

    let pages = document.querySelectorAll(".page");
    let selectedPage = document.getElementById(page);

    if (!selectedPage) {
        page = "home";
        selectedPage = document.getElementById("home");
    }

    pages.forEach(function(item) {
        item.classList.remove("active");
    });

    selectedPage.classList.add("active");

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}

window.addEventListener("hashchange", showPage);
window.addEventListener("load", showPage);


// 2. COURSE SEARCH

document.getElementById("courseSearch")
.addEventListener("input", function() {

    let search = this.value.toLowerCase();
    let cards = document.querySelectorAll(".course-card");
    let found = 0;

    cards.forEach(function(card) {

        let courseName = card.innerText.toLowerCase();

        if (courseName.includes(search)) {
            card.style.display = "block";
            found++;
        } else {
            card.style.display = "none";
        }
    });

    document.getElementById("courseMessage").textContent =
        found === 0 ? "No courses found." : "";
});


// 3. SELECT COURSE

function selectCourse(courseName) {

    location.hash = "admission";

    document.getElementById("course").value = courseName;

}


// 4. ADMISSION FORM SUBMISSION

document.getElementById("admissionForm")
.addEventListener("submit", function(event) {

    event.preventDefault();

    let name = document.getElementById("fullName").value.trim();
    let email = document.getElementById("email").value.trim();
    let phone = document.getElementById("phone").value.trim();
    let dob = document.getElementById("dob").value;
    let gender = document.getElementById("gender").value;
    let state = document.getElementById("state").value.trim();

    let qualification =
        document.getElementById("qualification").value;

    let percentage = Number(
        document.getElementById("percentage").value
    );

    let course = document.getElementById("course").value;

    let declaration =
        document.getElementById("declaration").checked;

    let message =
        document.getElementById("applicationMessage");

    if (!name || !email || !phone || !dob ||
        !gender || !state || !qualification || !course) {

        message.style.color = "red";
        message.textContent = "Please complete all required fields.";
        return;
    }

    if (percentage < 0 || percentage > 100) {
        message.style.color = "red";
        message.textContent = "Please enter a valid percentage.";
        return;
    }

    if (!declaration) {
        message.style.color = "red";
        message.textContent = "Please accept the declaration.";
        return;
    }

    // Generate application ID
    let applicationId = "UNI" +
        Math.floor(100000 + Math.random() * 900000);

    // Create application object
    let application = {
        id: applicationId,
        name: name,
        email: email,
        phone: phone,
        dob: dob,
        gender: gender,
        state: state,
        qualification: qualification,
        percentage: percentage,
        course: course,
        status: "Submitted",
        date: new Date().toLocaleDateString()
    };

    // Get existing applications
    let applications = JSON.parse(
        localStorage.getItem("universityApplications") || "[]"
    );

    // Save new application
    applications.push(application);

    localStorage.setItem(
        "universityApplications",
        JSON.stringify(applications)
    );

    // Show success message
    message.style.color = "green";
    message.textContent =
        "Application submitted successfully! Your Application ID is: "
        + applicationId;

    this.reset();

    // Save the latest ID for easy reference
    document.getElementById("applicationId").value =
        applicationId;

});


// 5. CHECK APPLICATION STATUS

function checkStatus() {

    let id = document.getElementById("applicationId")
        .value.trim().toUpperCase();

    let result = document.getElementById("statusResult");

    if (!id) {
        result.style.color = "red";
        result.textContent = "Please enter your application ID.";
        return;
    }

    let applications = JSON.parse(
        localStorage.getItem("universityApplications") || "[]"
    );

    let application = applications.find(function(item) {
        return item.id === id;
    });

    if (application) {

        result.style.color = "#173768";

        result.textContent =
            "Application found! Name: " + application.name +
            " | Course: " + application.course +
            " | Status: " + application.status +
            " | Submitted on: " + application.date;

    } else {

        result.style.color = "red";
        result.textContent =
            "Application not found. Please check your Application ID.";
    }
}
