function toggleMenu() {
    document.getElementById("navLinks").classList.toggle("active");
}

document.querySelectorAll('a[href^="About me"]').forEach(link => {
    link.addEventListener("click", function(e){
        e.preventDefault();

        document.querySelector(this.getAttribute("href"))
        .scrollIntoView({
            behavior:"smooth"
        });
    });
});

console.log("Skills Section Loaded Successfully");


function showSkill(skillId){

    const contents =
    document.querySelectorAll('.skill-content');

    contents.forEach(content => {
        content.classList.remove('active');
    });

    document
    .getElementById(skillId)
    .classList.add('active');
}

console.log("Projects Loaded");
console.log("Contact Section Loaded");


