const cards = document.querySelectorAll('.card');

cards.forEach(card => {
    card.addEventListener('click', function() {
        const countElement = this.querySelector('.count');
        
        let currentText = countElement.innerText;
        let count = parseInt(currentText.replace(/[^0-9]/g, ''));

        if (count > 0) {
            count--;
    
            countElement.innerText = count.toString().padStart(2, '0');

            if (count === 0) {
                this.classList.add('completed')
                countElement.innerText = "✓";
                countElement.style.backgroundColor = "#ff0000f9"; 
                countElement.style.color = "white";
            }
        }
    });
});
let fontSize = 18;

function toggleMenu(){
    let menu = document.getElementById("menuOptions");

    if(menu.style.display === "block"){
        menu.style.display = "none";
    }else{
        menu.style.display = "block";
    }
}

function increaseFont(){
    fontSize += 2;

    document.querySelectorAll(".text").forEach(el=>{
        el.style.fontSize = fontSize + "px";
    });
}

function decreaseFont(){
    fontSize -= 2;

    document.querySelectorAll(".text").forEach(el=>{
        el.style.fontSize = fontSize + "px";
    });
}