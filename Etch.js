let squaresN = 16;
let rows= 16;

function grid (n, r){
    for (let e=0; e<r; e++){
        const newRow = document.createElement("div");
        newRow.classList.add("row");
        document.getElementById("board").appendChild(newRow);
        for (let i=0; i<n; i++) {
            const newDiv = document.createElement("div");
            newDiv.classList.add("square");
            let idhere = e +"."+ i;
            newDiv.setAttribute ("id", idhere);
            newRow.appendChild(newDiv);

            const color = document.getElementById(idhere);
            color.addEventListener("mouseover", (event) => {
                color.style.backgroundColor="blue";
            }) //change square color on mouseover
        }
    }
}

grid (squaresN, rows);

function removeBoard (name) {
    let divs = document.getElementsByClassName(name);
    while (divs.length > 0) {
        divs[0].parentNode.removeChild(divs[0]);
    }
}

function newBoard () {
    inp = window.prompt("how many squares do you need? (max 100)");
    squaresN = Number(inp);
    console.log(squaresN);
    if (squaresN === null) {window.alert("Can't be empty"); }
    else if (squaresN > 100) {window.alert("Can't be > 100");}
    else if (squaresN < 1) {window.alert("Can't be < 1");}
    else if (isFinite(squaresN) === false) {window.alert("Has to be a number");}
    else {
        rows = squaresN;
        removeBoard ("square");
        removeBoard ("row");
        grid (squaresN, rows);
        }

    
}
