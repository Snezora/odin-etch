const mainContainer = document.querySelector(".container");
const mainBody = document.querySelector("body");

let width = 16;
let height = width;

const changeBtn = document.createElement("button");
changeBtn.textContent = "Change No. of Rows / Columns";

changeBtn.addEventListener("click", () => {
  const newValue = prompt("How many rows / columns?", width);
  console.log(newValue);

  if (newValue > 100 || newValue <= 0) {
    alert("Please choose a value between 1-100");
  } else {
    width = newValue;
    height = width;
    renderGrid();
  }
});

const renderGrid = () => {
  mainContainer.innerHTML = "";
  for (let iWidth = 0; iWidth < width; iWidth++) {
    const newLine = document.createElement("div");

    newLine.style.flex = 1;
    newLine.style.flexDirection = "row";
    newLine.style.flexGrow = 1;
    newLine.style.display = "flex";

    for (let iHeight = 0; iHeight < height; iHeight++) {
      const newBox = document.createElement("div");

      newBox.id = "gridBoxes";

      newBox.style.border = "2px black solid";
      newBox.style.flexGrow = 1;

      const randomColor = Math.floor(Math.random()*16777215).toString(16);

      newBox.addEventListener("mouseenter", () => {
        newBox.style.backgroundColor = "#" + randomColor;
      });

      newBox.addEventListener("mouseleave", () => {
        setTimeout(() => {
          newBox.style.backgroundColor = "white";
        }, 1000);
      });

      newLine.appendChild(newBox);
    }
    mainContainer.appendChild(newLine);
  }
};

renderGrid();

mainBody.insertBefore(changeBtn, mainContainer);
