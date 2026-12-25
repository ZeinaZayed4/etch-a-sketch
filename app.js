const container = document.querySelector(".container");
const btn = document.querySelector(".btn");
const sizeLabels = document.querySelectorAll(".grid-size");

function createSquares(num = 16, maxSide = 530) {
    container.replaceChildren();

    const side = maxSide / num;

    for (let i = 1; i <= num; i++) {
        const row = document.createElement("div");
        row.classList.add("row");

        for (let j = 1; j <= num; j++) {
            const square = document.createElement("div");

            square.classList.add("square");
            square.style.width = `${side}px`;
            square.style.height = `${side}px`;

            row.appendChild(square);
        }
        container.append(row);
    }

    sizeLabels.forEach(label => label.textContent = num);
}

container.addEventListener("mouseover", (event) => {
    const square = event.target;
    if (!square.classList.contains("square")) return;

    const red = Math.floor(Math.random() * 256);
    const green = Math.floor(Math.random() * 256);
    const blue = Math.floor(Math.random() * 256);

    const level = Math.min(Number(square.dataset.level || 0) + 1, 10);
    square.dataset.level = level;
    square.style.backgroundColor = `rgb(${red} ${green} ${blue} / ${level / 10})`;
});

btn.addEventListener("click", () => {
    let input = prompt("Enter a whole number between 1 and 100");

    while (input !== null) {
        const num = Number(input);

        if (Number.isInteger(num) && num >= 1 && num <= 100) {
            createSquares(num);
            return;
        }

        input = prompt(
            "Invalid number. Enter a whole number between 1 and 100",
        );
    }
});

createSquares();
