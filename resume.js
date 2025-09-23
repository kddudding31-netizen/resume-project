//Define Variables
let myName = "Kole";
let myEmail = "kddudding@oru.edu";
let title = "Student";
let education = "Oral Roberts University"
let experience = "Landscaping, Car detailing";
let skills = ["Communication", "Leadership", "Problem Solving"];


//Connect Variable to the HTML (ligaments)
document.getElementById("my-name").textContent = myName;
document.getElementById("my-email").textContent = myEmail;
document.getElementById("title").textContent = title;
document.getElementById("education").textContent = education;
document.getElementById("experience").textContent = experience;
document.getElementById("skills").textContent = skills;

let skillslist = document.createElement("ul");

for (let i = 0; i < skills.length; i++) {
 let li = document.createElement("li");
 li.textContent = skills[i];
 skillsList.appendChild(li);
}
document.body.appendChild(skillsList);

function showFunFact() {
 alert("Fun Fact: I like to read");
}
