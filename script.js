const words = [
    "Computer Engineering Student",
    "Aspiring Web Developer",
    "Frontend Learner",
    "Cybersecurity Learner",
    "Technology Enthusiast"
];

const el = document.querySelector('.typing-text span');
let w = 0, c = 0, deleting = false;

function type() {
    el.textContent = words[w].slice(0, c);

    if (!deleting) {
        c++;
        if (c > words[w].length) {
            deleting = true;
            return setTimeout(type, 1200);
        }
    } else {
        c--;
        if (c < 0) {
            deleting = false;
            c = 0;
            w = (w + 1) % words.length;
        }
    }
    setTimeout(type, deleting ? 10 : 100);
}

type();
