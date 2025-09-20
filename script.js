const Q1 = document.getElementById("Q1");
const Q2 = document.getElementById("Q2");
const Q3 = document.getElementById("Q3");
const Q4 = document.getElementById("Q4");
const Q5 = document.getElementById("Q5");
const Q6 = document.getElementById("Q6");
const Q7 = document.getElementById("Q7");
const notification = document.getElementById("openPopup");
const closeNotification = document.getElementById("closePopup");

function toggleAnswer(questionDiv, answerText) {
    let existing = questionDiv.querySelector(".answer");

    if (existing) {
        existing.remove(); 
    } else {
        const answer = document.createElement("div");
        answer.classList.add("answer");
        answer.innerHTML = `<p>${answerText}</p>`;
        questionDiv.appendChild(answer);
    }
}

Q1.addEventListener("click", () => {
    toggleAnswer(Q1, "HTML (HyperText Markup Language) is the standard language used to structure content on the web. It defines elements like headings, paragraphs, links, images, tables, and forms.");
});

Q2.addEventListener("click", () => {
    toggleAnswer(Q2, "HTML is the original markup language, while HTML5 is its latest version. HTML5 introduces semantic tags like &lt;header&gt;, &lt;footer&gt;, &lt;article&gt;, &lt;section&gt;, multimedia support (&lt;audio&gt;, &lt;video&gt;), canvas, and local storage.");
});

Q3.addEventListener("click", () => {
    toggleAnswer(Q3, "Inline CSS is written inside the HTML element, internal CSS is inside &lt;style&gt; within the HTML file, and external CSS is written in a separate .css file linked to the page.");
});

Q4.addEventListener("click", () => {
    toggleAnswer(Q4, "Flexbox is used for one-dimensional layouts (row or column), while Grid is used for two-dimensional layouts (rows and columns).");
});

Q5.addEventListener("click", () => {
    toggleAnswer(Q5, "== checks only values and allows type conversion, while === checks both value and data type (strict comparison).");
});

Q6.addEventListener("click", () => {
    toggleAnswer(Q6, "DOM (Document Object Model) represents an HTML document as a tree structure. JavaScript can use it to dynamically change or access webpage elements.");
});

Q7.addEventListener("click", () => {
    toggleAnswer(Q7, "GET sends data via URL (less secure, limited length), while POST sends data in the request body (more secure, used for forms like login/signup).");
});

notification.addEventListener("click" , ()=>{
    document.querySelector("#popup").style.display = "block";
})

closeNotification.addEventListener("click" , ()=>{
    document.querySelector("#popup").style.display = "none";
})

const images = [
    "JS1.jpeg",
    "JS2.jpeg",
    "JS3.png"
];
let currentIndex = 0;

const sliderImage = document.getElementById("slider-image");
const prevBtn = document.getElementById("prev-btn");
const nextBtn = document.getElementById("next-btn");

sliderImage.src = images[currentIndex];

prevBtn.addEventListener("click", () => {
    currentIndex = (currentIndex - 1 + images.length) % images.length;
    sliderImage.src = images[currentIndex];
});

nextBtn.addEventListener("click", () => {
    currentIndex = (currentIndex + 1) % images.length;
    sliderImage.src = images[currentIndex];
});