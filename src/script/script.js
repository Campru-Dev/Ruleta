const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36];
const reds = [1, 3, 5, 7, 9, 12, 14, 16, 18, 19, 21, 23, 25, 27, 30, 32, 34, 36];
const blacks = [2, 4, 6, 8, 10, 11, 13, 15, 17, 20, 22, 24, 26, 28, 29, 31, 33, 35];

const firstRow = [3,6,9,12,15,18,21,24,27,30,33,36];
const secondRow = [2,5,8,11,14,17,20,23,26,29,32,35];
const thirdRow = [1,4,7,10,13,16,19,22,25,28,31,34];

const slotsArray = [];

printTable();

window.onload = function () {

    const cell = document.querySelectorAll(".border");

    cell.forEach(element => {

        element.addEventListener("click", () => {
            setSlot(element.dataset.name);
        })

    });

}

/**
 * 
 * 
 * 
 */
function printTable() {
    let cell = document.querySelectorAll(".cell");
    document.getElementsByClassName("");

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
 * @param {*} slot 
 */

function setSlot(slot) {

    const cell = document.querySelectorAll(".border");

    cell.forEach(element => {

        let selectedElement = element.dataset.name == slot;

        if (selectedElement) {
            slotsArray.push(slot);
            element.classList.add("slot");
            //checkSlot(slot);
        }

    });

}

/**
 * 
 * Get a random number from numbers of roulette and says which type it is
 * for calling a function which compare the player slots with the number result
 * 
 */
function rollingTheRoulette() {

    // Geting an random number from roulette
    let rouletteNumber = Math.floor(Math.random() * numbers.length);

    let color = "";
    let parity = "";
    let half = "";
    let sector = "";
    let row = "";

    console.log(rouletteNumber);

    if(rouletteNumber == 0){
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
        if(element == rouletteNumber){
            color = "black";
        }
    });

    // Check the number is even or odd
    if(rouletteNumber % 2 == 0){
        parity = "even";
    } else {
        parity = "odd";
    }

    // Check if from first half or second haft
    if(rouletteNumber >= 18){
        half = "first-half";
    } else {
        half = "second-half";
    }

    // Check if number is from first sector, second sector or third sector
    if(rouletteNumber>=1 && rouletteNumber<=12 ){
        sector = "first-sector";
    }else if(rouletteNumber>=13&&rouletteNumber<=24){
        sector = "second-sector";
    }else{ 
        sector = "third-sector";
    }

    // Check number is from first row
    firstRow.forEach(element => {
        if(element == rouletteNumber){
            row = "first-row";
        }
    });

    // Check number is from second row
    secondRow.forEach(element => {
        if(element == rouletteNumber){
            row = "second-row";
        }
    });

    // Check number is from third row
    thirdRow.forEach(element => {
        if(element == rouletteNumber){
            row = "third-row";
        }
    });
}

function comparingSlots(number, color, parity, half, sector, row) {

    slotsArray.forEach(slot, () => {

        if(slot == number){
            calculeResults();
        }

        if(slot == color){
            calculeResults();
        }

        if(slot == parity){
            calculeResults();
        }

        if(slot == half){
            calculeResults();
        }

        if(slot == sector){
            calculeResults();
        }

        if(slot == row){
            calculeResults();
        }

    })


}

function calculeResults() {
    console.log("YES BABY");
}
