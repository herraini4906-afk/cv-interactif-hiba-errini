// Update year automatically
document.getElementById("year").textContent = new Date().getFullYear();

// Smooth scroll for navbar links
document.querySelectorAll('a.nav-link').forEach(link => {
    link.addEventListener('click', function(e){
        if(this.hash){
            e.preventDefault();
            const target = document.querySelector(this.hash);
            const offset = target.offsetTop - 70;
            window.scrollTo({ top: offset, behavior: "smooth" });
        }
    });
});
