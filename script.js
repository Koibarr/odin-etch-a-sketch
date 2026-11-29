function randomColor() {
  return "#" + Math.floor(Math.random() * 0x1000000)
    .toString(16)
    .padStart(6, "0");
}

function createGrid(numberOfSquares) {
    const createdGrid = document.createElement('div');
    createdGrid.className = 'createdGrid';
    for(j=0; j<numberOfSquares; j++){
        const divRow = document.createElement('div');
        divRow.className = 'row';
        divRow.style.height = `${defaultWIDTHnHEIGHT/numberOfSquares}px`;
        divRow.style.display = "flex";
        for(i = 0; i < numberOfSquares; i++){
            const divCell = document.createElement('div');
            divCell.className = "cell";
            divCell.style.border = '1px solid black';
            divCell.style.width = `${defaultWIDTHnHEIGHT/numberOfSquares}px`;
            divCell.addEventListener('mouseover', () => {
                divCell.style.backgroundColor = `${randomColor()}`;
            });
            divRow.appendChild(divCell);
        }
        createdGrid.appendChild(divRow);
    }
    gridContainer.appendChild(createdGrid);
}

const defaultWIDTHnHEIGHT = 800;
var numberOfSquares = 16;

const gridContainer = document.querySelector(`#gridContainer`);
gridContainer.style.height = `${defaultWIDTHnHEIGHT}px`;
gridContainer.style.width = `${defaultWIDTHnHEIGHT}px`;
gridContainer.style.display = "flex";
gridContainer.style.flexDirection = "column";
gridContainer.style.border = '1px solid black';
gridContainer.style.marginTop = '50px';

createGrid(numberOfSquares);

const numberButton = document.querySelector('#numberButton');
numberButton.addEventListener('click', () => {
    document.querySelector('.createdGrid').remove();
    numberOfSquares = prompt("Enter number of squares per side for the new grid. (1 - 100)");
    while (numberOfSquares < 1 || numberOfSquares > 100) {
        numberOfSquares = prompt("Enter a number from 1 to 100.");
    }
    createGrid(numberOfSquares);
});