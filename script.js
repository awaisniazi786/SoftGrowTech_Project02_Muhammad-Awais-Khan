function scrollToSection(){
    document.getElementById("plans").scrollIntoView({behavior:'smooth'});
}

// Observer triggers show class when element enters viewport, removes when leaves
const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if(entry.isIntersecting){
            entry.target.classList.add("show");
        } else {
            entry.target.classList.remove("show");
        }
    });
}, { threshold: 0.2 }); // trigger when 20% of the element is visible

document.querySelectorAll('.hidden').forEach(el => observer.observe(el));