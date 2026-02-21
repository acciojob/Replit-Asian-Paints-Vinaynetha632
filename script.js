//your JS code here. If required.
// Change Color Button
document.getElementById("change_button").addEventListener("click", function () {

    var blockId = document.getElementById("block_id").value;
    var colour = document.getElementById("colour_id").value;

    // Reset all grid backgrounds first
    for (var i = 1; i <= 9; i++) {
        document.getElementById(i).style.backgroundColor = "transparent";
    }

    // Change selected block color if valid
    if (blockId >= 1 && blockId <= 9) {
        document.getElementById(blockId).style.backgroundColor = colour;
    }
});


// Reset Button
document.getElementById("Reset").addEventListener("click", function () {

    for (var i = 1; i <= 9; i++) {
        document.getElementById(i).style.backgroundColor = "transparent";
    }

});