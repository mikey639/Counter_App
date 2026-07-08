const text = "Counter App";
const title = document.getElementById("heading-title");

let record = document.getElementById("record");
let i = 0;

function typeWriter() {
    if (i < text.length){
        title.textContent += text.charAt(i); //convert text into char and title.textContent told javaScript that title in text content
        i++;
        setTimeout(typeWriter, 150); // speed
    }
}

typeWriter();

const conuntEl = document.getElementById("Counter-El");
let count = 0;

function increment() {
    count += 1;
    conuntEl.textContent = count;
}

function decrement() {
    count -= 1;
    conuntEl.textContent = count;

}



function save() {
    let countStr = " " + count + ","; 
    record.innerText += countStr;
    count = 0;
    conuntEl.textContent = count;
}

function reset() {
    record.innerText = " Previous save: ";
}   