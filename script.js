function schoolEvent() {

//1: School Event Entry Check

    var schoolId = prompt("Are you wearing your school ID? (yes/no)").toLowerCase();

    if(schoolId=="yes"){
        alert("Welcome to the event!")
    } else {
        alert("Please show your ID.")
    }

}

function jeepDisc() {

//2: Jeepney Fare Discount

    var student = prompt("Are you a student? (yes/no)").toLowerCase();
    var senior = prompt("Are you a senior citizen? (yes/no)").toLowerCase();

    if(student=="yes" || senior=="yes") {
        alert("You get a discounted fare.");
    } else {
        alert("You will pay a regular fare.");
    }

}

function quizGrade() {

//3: Quiz Grade Evaluator

    var score = prompt("Please input your quiz score (0-100)");

    if(score >= 90 && score >= 100) {
        alert("Excellent.");
    } else if (score < 90 && score >= 75) {
        alert("Good job.");
    } else if (score < 75 && score >= 60) {
        alert("You passed.");
    } else if (score < 60 && score >= 0) {
        alert("You need to review.");
    } else {
        alert("Please input a score between 0-100.");
    }

}

function dataPromo() {

//4: Data Promo Selector

    var choice = prompt("Select a data promo: A, B, or C").toUpperCase();

    switch (choice) {
        case "A":
            alert("1GB for 1 day");
            break;
        case "B":
            alert("5GB for 7 days");
            break;
        case "C":
            alert("10GB for 30 days");
            break;
        default:
            alert("Invalid choice.")
    }

}

function vowelCntr() {

//5: Vowel Counter in Your Name

    var name=prompt("Please input your full name.").toLowerCase();
    var vowelCnt=0;

    for (let i = 0; i < name.length; i++) { 
        if(name[i]=="a"||name[i]=="e"||name[i]=="i"||name[i]=="o"||name[i]=="u") {
            vowelCnt++;
        }
    }

    alert("Your name contains " + vowelCnt + " vowels.");

}

function username() {

//6: Username Validator

    var hasSpace=false;
    var overCharLimit=false;
    var usernameAccepted=false;

    while (usernameAccepted==false) {
    
        var username=prompt("Enter your username.");

        for (let i = 0; i < username.length; i++) {
            if(username.length > 6) {
                overCharLimit=true;
            } else if(username[i]==" ") {
                hasSpace=true;
            } else {
                usernameAccepted=true;
            }
        }

        if(overCharLimit==true) {
            alert("Username must be at least 6 characters.");
        } else if (hasSpace==true) {
            alert("Username must not contain spaces.");
        } else if (usernameAccepted=true) {
            alert("Valid username.");
        }

    }

}

function login() {

    let attempts = 0;

    while (attempts < 3) {
        passwordInput = prompt("Input password.");
        if (passwordInput == "Grade9JS") {
            alert("Login successful.");
            break;
        } else if (attempts == 2) {
            alert("Account locked.");
        }

        attempts++;

    }

}