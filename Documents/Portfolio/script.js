document.addEventListener("DOMContentLoaded", function () {
    const headerArea = document.querySelector(".header-area");
    const navLinks = document.querySelectorAll(".header ul li a");
    const navbar = document.querySelector(".navbar");
    const menuIcon = document.querySelector(".menu_icon");

    function updateActiveSection() {
        requestAnimationFrame(() => {
            const scrollPosition = window.scrollY;

            if (scrollPosition === 0) {
                navLinks.forEach(link => link.classList.remove("active"));
                document.querySelector(".header ul li a[href='#home']")?.classList.add("active");
                return;
            }

            document.querySelectorAll("section").forEach(section => {
                const target = section.getAttribute("id");
                const offset = section.offsetTop;
                const height = section.offsetHeight;

                if (target && scrollPosition >= offset - 40 && scrollPosition < offset + height - 40) {
                    navLinks.forEach(link => link.classList.remove("active"));
                    document.querySelector(`.header ul li a[href="#${target}"]`)?.classList.add("active");
                }
            });
        });
    }

    window.addEventListener("scroll", function () {
        if (window.scrollY > 1) {
            headerArea?.classList.add("sticky");
        } else {
            headerArea?.classList.remove("sticky");
        }

        updateActiveSection();
    });

    navLinks.forEach(link => {
        link.addEventListener("click", function (event) {
            event.preventDefault();

            const target = this.getAttribute("href");
            const targetElement = target === "#home" ? document.body : document.querySelector(target);
            const offset = target === "#home" ? 0 : targetElement.offsetTop - 40;

            window.scrollTo({ top: offset, behavior: "smooth" });
            navbar?.classList.remove("open");
        });
    });

    menuIcon?.addEventListener("click", function () {
        navbar?.classList.toggle("open");
    });

    if (typeof ScrollReveal !== "undefined") {
        ScrollReveal({
            distance: "100px",
            duration: 400,
            delay: 100,
            easing: "ease-in-out",
            reset: false
        });

        ScrollReveal().reveal(".header a, .profile-photo, .about-content, .education", { origin: "left" });
        ScrollReveal().reveal(".header ul, .profile-text, .about-skills, .internship", { origin: "right" });
        ScrollReveal().reveal(".project-title, .contact-title", { origin: "top" });
        ScrollReveal().reveal(".projects, .contact", { origin: "bottom" });
    }

    const scriptURL = "https://script.google.com/macros/s/AKfycbzUSaaX3XmlE5m9YLOHOBrRuCh2Ohv49N9bs4bew7xPd1qlgpvXtnudDs5Xhp3jF-Fx/exec";
    const form = document.forms.submitToGoogleSheet;
    const msg = document.getElementById("msg");

    form?.addEventListener("submit", function (event) {
        event.preventDefault();

        msg.innerHTML = "Sending message...";
        msg.style.color = "#4fd1c5";

        fetch(scriptURL, { method: "POST", body: new FormData(form) })
            .then(response => {
                if (!response.ok) {
                    throw new Error("Form service rejected the message");
                }

                msg.innerHTML = "Message sent successfully";
                msg.style.color = "green";
                setTimeout(() => msg.innerHTML = "", 5000);
                form.reset();
            })
            .catch(() => {
                msg.innerHTML = "Message could not be sent. Please email me directly at srirxm.29@gmail.com.";
                msg.style.color = "red";
                setTimeout(() => msg.innerHTML = "", 7000);
            });
    });

    updateActiveSection();
});
