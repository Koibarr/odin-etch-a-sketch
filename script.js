const defaultWIDTHnHEIGHT = 300;

const gridContainer = document.querySelector(`#gridContainer`);
gridContainer.style.height = `${defaultWIDTHnHEIGHT}px`;
gridContainer.style.width = `${defaultWIDTHnHEIGHT}px`;
gridContainer.style.display = "flex";
gridContainer.style.flexDirection = "column";
gridContainer.style.border = '1px solid black';


for(j=0; j<16; j++){
    const divRow = document.createElement('div');
    divRow.className = 'row';
    divRow.style.height = `${defaultWIDTHnHEIGHT/16}px`;
    divRow.style.display = "flex";
    for(i = 0; i < 16; i++){
        const divCell = document.createElement('div');
        divCell.className = "cell";
        divCell.style.border = '1px solid black';
        divCell.style.width = `${defaultWIDTHnHEIGHT/16}px`;
        divCell.addEventListener('mouseover', () => {
            divCell.style.backgroundColor = 'red';
        });
        divRow.appendChild(divCell);
    }
    gridContainer.appendChild(divRow);
}