
console.log("Script");

const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36];
const reds = [1, 3, 5, 7, 9, 12, 14, 16, 18, 19, 21, 23, 25, 27, 30, 32, 34, 36];
const blacks = [2, 4, 6, 8, 10, 11, 13, 15, 17, 20, 22, 24, 26, 28, 29, 31, 33, 35];

const firstRow = [3, 6, 9, 12, 15, 18, 21, 24, 27, 30, 33, 36];
const secondRow = [2, 5, 8, 11, 14, 17, 20, 23, 26, 29, 32, 35];
const thirdRow = [1, 4, 7, 10, 13, 16, 19, 22, 25, 28, 31, 34];


let slotsArray = [];

let bet = 0;

const chips_count = document.getElementById("chips_count");

printTable();

window.onload = function () {
    const chips = document.querySelectorAll(".chip");
    const cells = document.querySelectorAll(".border");

    let selectedChip = null;

    chips.forEach(chip => {
        chip.addEventListener("click", () => {
            selectedChip = chip.dataset.chip;
        });
    });

    cells.forEach(cell => {
        cell.addEventListener("click", () => {
            if (selectedChip) {
                setSlot(cell.dataset.name, selectedChip);
                selectedChip = null;  
            }
        });
    });
};

/**
 * 
 * 
 * 
 */
function printTable() {
    let cell = document.querySelectorAll(".cell");

    let green = [0];

    cell.forEach(element => {
        // element.addEventListener('click', () => {
        //     setSlot(element.)
        // })
        if (reds.includes(parseInt(element.innerHTML))) {

            element.style.backgroundColor = "red";
            element.style.color = "white";

        } else if (green.includes(parseInt(element.innerHTML))) {

            element.style.backgroundColor = "rgba(96, 204, 96, 1)";
            element.style.color = "white";


        } else {

            element.style.backgroundColor = "black";
            element.style.color = "white";

        }

    });
}

/**
 * 
 * @param {*} 
 */

function setSlot(slotName, chipType) {

    console.log(slotName);
    console.log(chipType);

    const cell = document.querySelectorAll(".border");

    cell.forEach(element => {

        let selectedElement = element.dataset.name == slotName;

        if (selectedElement && element.classList.contains("slot")) {
            setNewBetToExistingSlot(slotName, chipType);
        } else {
            if (selectedElement) {
                slotsArray.push([slotName, chipType]);
                element.classList.add("slot");
                element.classList.add("slot-"+chipType);
                chips_count.innerHTML = parseInt(chips_count.innerHTML) - chipType;
            }
        }

    });

    console.log(slotsArray);

}

function setNewBetToExistingSlot(inputNumber, newBet) {
    
    for(let i = 0; i < slotsArray.length; i++){
        if(inputNumber == slotsArray[i][0]){
            let betInSelectedSlot = parseInt(slotsArray[i][1]);

            slotsArray[i][1] = betInSelectedSlot + parseInt(newBet);
            console.log(slotsArray[i][1]);
        }
    }

}


/**
 * 
 * Get a random number from numbers of roulette and says which type it is
 * for calling a function which compare the player slots with the number result
 * 
 */
function rollingTheRoulette(rouletteNumber) {

    let color = "";
    let parity = "";
    let half = "";
    let sector = "";
    let row = "";

    console.log(rouletteNumber);

    if (rouletteNumber == 0) {
        comparingSlots(rouletteNumber);
    }

    // Check if roulette number is red
    reds.forEach(element => {

        if (element == rouletteNumber) {
            color = "red";
        }

    });

    // Check if roulette number is black
    blacks.forEach(element => {
        if (element == rouletteNumber) {
            color = "black";
        }
    });

    // Check the number is even or odd
    if (rouletteNumber % 2 == 0) {
        parity = "even";
    } else {
        parity = "odd";
    }

    // Check if from first half or second haft
    if (rouletteNumber >= 18) {
        half = "second-half";
    } else {
        half = "first-half";
    }

    // Check if number is from first sector, second sector or third sector
    if (rouletteNumber >= 1 && rouletteNumber <= 12) {
        sector = "first-sector";
    } else if (rouletteNumber >= 13 && rouletteNumber <= 24) {
        sector = "second-sector";
    } else {
        sector = "third-sector";
    }

    // Check number is from first row
    firstRow.forEach(element => {
        if (element == rouletteNumber) {
            row = "first-row";
        }
    });

    // Check number is from second row
    secondRow.forEach(element => {
        if (element == rouletteNumber) {
            row = "second-row";
        }
    });

    // Check number is from third row
    thirdRow.forEach(element => {
        if (element == rouletteNumber) {
            row = "third-row";
        }
    });

    const winnerNumber = {
        "number": rouletteNumber,
        "color": color,
        "parity": parity,
        "half": half,
        "sector": sector,
        "row": row
    }

    comparingSlots(winnerNumber);
}

function comparingSlots(winnerNumber) {

    console.log(winnerNumber);

    for(let i = 0; i < slotsArray.length; i++){

        let slot = slotsArray[i];
        let reward = 0;

        // Comparing the sloted numbers with roulette number
        if (slot[0] == winnerNumber.number) {
            console.log(slot[1]);
            reward = parseInt(slot[1]) * 35;
            chips_count.innerHTML = reward;
        }

        // Comparing the color
        if (slot[0] == winnerNumber.color) {
            console.log(slot[1]);
            reward = parseInt(slot[1]) * 2;
            chips_count.innerHTML = parseInt(chips_count.innerHTML) + reward;

        }

        // Comparing if is even or odd
        if (slot == winnerNumber.parity) {
            console.log(slot[1]);
            reward = parseInt(slot[1]) * 2;
            chips_count.innerHTML = parseInt(chips_count.innerHTML) + reward;
        }

        // Comparing which half it is
        if (slot == winnerNumber.half) {
            console.log(slot[1]);
            reward = parseInt(slot[1]) * 2;
            chips_count.innerHTML = parseInt(chips_count.innerHTML) + reward;
        }

        // Comparing the sector with sloted
        if (slot == winnerNumber.sector) {
            console.log(slot[1]);
            reward = parseInt(slot[1]) * 3;
            chips_count.innerHTML = parseInt(chips_count.innerHTML) + reward;
        }

        // Comparing the row with sloted
        if (slot == winnerNumber.row) {
            console.log(slot[1]);
            reward = parseInt(slot[1]) * 3;
            chips_count.innerHTML = parseInt(chips_count.innerHTML) + reward;
        }

    }

    finish_game();

}

function finish_game() {
    const cells = document.querySelectorAll(".slot");

    cells.forEach(element => {
        element.classList.remove("slot");
        element.classList.remove("slot-10");
        element.classList.remove("slot-25");
        element.classList.remove("slot-50");
        element.classList.remove("slot-100");
        element.classList.remove("slot-500");
        element.classList.remove("slot-1000");
    });

    slotsArray = [];
}
