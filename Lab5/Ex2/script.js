
document.addEventListener('DOMContentLoaded', () => {
    const paragraph = document.getElementById('text-paragraph');
    const button = document.getElementById('change-color-button');
    const messageDiv = document.getElementById('message');
    const resetButton = document.getElementById('reset-button');

    // Change text color and dynamically add message on button click

    let msg;

    button.addEventListener('click', () => {

        paragraph.style.color = "red";
        

        if(!msg){
            msg = document.createElement('p');
            msg.textContent = "The colour has been changed!";
            messageDiv.appendChild(msg);

        }
        

        
    });

    // Reset color and dynamically remove the message on button click
    resetButton.addEventListener('click', () => {

        paragraph.style.color = "black";

        messageDiv.removeChild(msg);
        msg = null;
       
       
    });

    // Revert text color on hover
    paragraph.addEventListener('mouseover', () => {

        paragraph.style.color = "black";

        messageDiv.removeChild(msg);
        msg = null;
      
    });
});
