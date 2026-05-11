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
            newRow.appendChild(newDiv);
        }
    }
}

grid (squaresN, rows);

