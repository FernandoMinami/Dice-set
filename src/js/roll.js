document.addEventListener('DOMContentLoaded', () => {
    const rollButtons = document.querySelectorAll('.roll-button');
    const modal = document.getElementById('diceModal');
    const diceResult = document.getElementById('diceResult');
    const closeButton = document.querySelector('.close-button');

    rollButtons.forEach(button => {
        button.addEventListener('click', () => {
            const dieType = button.getAttribute('data-die');
            const maxNumber = parseInt(dieType.substring(1)); // Extract the number from "d4", "d6", etc.
            rollDiceWithAnimation(maxNumber);
        });
    });

    function rollDiceWithAnimation(maxNumber) {
        let currentNumber = 1;
        const intervalTime = 10; // Time between number changes (in milliseconds)
        const animationDuration = 2000; // Total animation duration (2 seconds)

        // Start the rolling animation
        const interval = setInterval(() => {
            currentNumber = Math.floor(Math.random() * maxNumber) + 1; // Generate a random number
            diceResult.textContent = currentNumber; // Update the number in the modal
        }, intervalTime);

        // Stop the animation after 2 seconds and show the final result
        setTimeout(() => {
            clearInterval(interval); // Stop the rolling animation
            const finalResult = Math.floor(Math.random() * maxNumber) + 1; // Final dice roll
            diceResult.textContent = `${finalResult}`; // Display the final result
        }, animationDuration);

        // Show the modal
        modal.style.display = 'flex';
    }

    // Hide the modal when the close button is clicked
    closeButton.addEventListener('click', () => {
        modal.style.display = 'none';
        diceResult.textContent = ''; // Clear the result for next time
    });

    // Optional: Hide the modal when clicking outside the modal content
    window.addEventListener('click', (event) => {
        if (event.target === modal) {
            modal.style.display = 'none';
            diceResult.textContent = ''; // Clear the result for next time
        }
    });
});