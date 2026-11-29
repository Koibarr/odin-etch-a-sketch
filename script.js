const defaultWIDTHnHEIGHT = 800;
var numberOfSquares = 16;

const numberButton = document.querySelector('#numberButton');
numberButton.addEventListener('click', () => {
    numberOfSquares = prompt("Enter number of squares per side for the new grid.", "");
});

const gridContainer = document.querySelector(`#gridContainer`);
gridContainer.style.height = `${defaultWIDTHnHEIGHT}px`;
gridContainer.style.width = `${defaultWIDTHnHEIGHT}px`;
gridContainer.style.display = "flex";
gridContainer.style.flexDirection = "column";
gridContainer.style.border = '1px solid black';
gridContainer.style.marginTop = '50px';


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
            divCell.style.backgroundColor = 'red';
        });
        divRow.appendChild(divCell);
    }
    gridContainer.appendChild(divRow);
}