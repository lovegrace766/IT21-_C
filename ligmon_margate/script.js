document.getElementById("btn").addEventListener("click", function(){
    alert("Knowledge Will Bring You The Opportunity To Make Difference!");
 });


 function updateDisplay() {
    let textbox = document.getElementById('textbook');
    let displayText = document.getElementById('display');

    displayText.textContent = textbox.value;
}