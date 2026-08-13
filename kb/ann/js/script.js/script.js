

window.addEventListener("load", () => {
    const loader = document.getElementById("loader");

    if (loader) {
        loader.style.opacity = "0";

        setTimeout(() => {
            loader.style.display = "none";
        }, 500);
    }
});



const menuBtn = document.querySelector(".menu-btn");
const navLinks = document.querySelector(".nav-links");

if (menuBtn && navLinks) {

    menuBtn.addEventListener("click", () => {

        navLinks.classList.toggle("show");

    });

}



const typing = document.getElementById("typing");

const words = [

    "Frontend Developer",

    "Web Designer",

    "JavaScript Developer",

    "Freelancer"

];

let wordIndex = 0;

let letterIndex = 0;

let deleting = false;

function typeEffect() {

    if (!typing) return;

    const current = words[wordIndex];

    if (!deleting) {

        typing.textContent = current.substring(0, letterIndex++);

        if (letterIndex > current.length) {

            deleting = true;

            setTimeout(typeEffect, 1500);

            return;

        }

    } else {

        typing.textContent = current.substring(0, letterIndex--);

        if (letterIndex < 0) {

            deleting = false;

            wordIndex++;

            if (wordIndex >= words.length) {

                wordIndex = 0;

            }

        }

    }

    setTimeout(typeEffect, deleting ? 50 : 120);

}

typeEffect();



const counters = document.querySelectorAll(".counter");

counters.forEach(counter => {

    const update = () => {

        const target = Number(counter.dataset.target);

        const current = Number(counter.innerText);

        const increment = target / 100;

        if (current < target) {

            counter.innerText = Math.ceil(current + increment);

            requestAnimationFrame(update);

        } else {

            counter.innerText = target;

        }

    };

    update();

});



const progress = document.getElementById("progress-bar");

window.addEventListener("scroll", () => {

    if (!progress) return;

    const total =
        document.documentElement.scrollHeight -
        window.innerHeight;

    const value =
        (window.scrollY / total) * 100;

    progress.style.width = value + "%";

});



const cursor = document.querySelector(".cursor");

if (cursor) {

    document.addEventListener("mousemove", (e) => {

        cursor.style.left = e.clientX + "px";

        cursor.style.top = e.clientY + "px";

    });

}





const themeBtn = document.getElementById("themeBtn");

if (themeBtn) {

    themeBtn.addEventListener("click", () => {

        document.body.classList.toggle("light");

        if (document.body.classList.contains("light")) {

            themeBtn.innerHTML = "☀️";

            localStorage.setItem("theme", "light");

        } else {

            themeBtn.innerHTML = "🌙";

            localStorage.setItem("theme", "dark");

        }

    });

}



if (localStorage.getItem("theme") === "light") {

    document.body.classList.add("light");

    if (themeBtn) {

        themeBtn.innerHTML = "☀️";

    }

}



const revealElements = document.querySelectorAll(

    ".fade-up,.fade-left,.fade-right,.zoom"

);

function revealOnScroll() {

    revealElements.forEach((item) => {

        const top = item.getBoundingClientRect().top;

        if (top < window.innerHeight - 100) {

            item.classList.add("show");

        }

    });

}

window.addEventListener("scroll", revealOnScroll);

revealOnScroll();



const sections = document.querySelectorAll("section");

const navItems = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach((section) => {

        const sectionTop = section.offsetTop - 150;

        if (scrollY >= sectionTop) {

            current = section.getAttribute("id");

        }

    });

    navItems.forEach((link) => {

        link.classList.remove("active");

        if (link.getAttribute("href").includes(current)) {

            link.classList.add("active");

        }

    });

});



const topBtn = document.createElement("button");

topBtn.innerHTML = "↑";

topBtn.id = "topBtn";

document.body.appendChild(topBtn);

topBtn.style.cssText = `
position:fixed;
right:25px;
bottom:25px;
width:50px;
height:50px;
border:none;
border-radius:50%;
background:cyan;
font-size:22px;
cursor:pointer;
display:none;
z-index:9999;
box-shadow:0 0 20px cyan;
`;

window.addEventListener("scroll", () => {

    if (window.scrollY > 300) {

        topBtn.style.display = "block";

    } else {

        topBtn.style.display = "none";

    }

});

topBtn.onclick = () => {

    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

};



document.querySelectorAll('a[href^="#"]').forEach(anchor => {

    anchor.addEventListener("click", function (e) {

        e.preventDefault();

        const target = document.querySelector(this.getAttribute("href"));

        if (target) {

            target.scrollIntoView({

                behavior: "smooth"

            });

        }

    });

});






const fills = document.querySelectorAll(".skill-fill");
const percents = document.querySelectorAll(".percent");

let animated = false;

function animateSkills() {

    const section = document.querySelector(".skills");

    if (!section) return;

    const top = section.getBoundingClientRect().top;

    if (top < window.innerHeight - 100 && !animated) {

        animated = true;

        fills.forEach(fill => {

            fill.style.width = fill.dataset.width + "%";

        });

        percents.forEach(percent => {

            let count = 0;

            const target = +percent.dataset.target;

            const timer = setInterval(() => {

                count++;

                percent.innerHTML = count + "%";

                if (count >= target) {

                    clearInterval(timer);

                }

            }, 20);

        });

    }

}

window.addEventListener("scroll", animateSkills);

animateSkills();