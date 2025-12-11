let starHolder = document.querySelectorAll('.star');
let output = document.querySelector('.output-result');
let starBox = document.querySelector('.Submit-btn');
let countingRating = 0;

starHolder.forEach((star, index) => {
  star.addEventListener('click', () => {
    starHolder.forEach(btn => {
      btn.classList.remove('active');
    });
 
    for ( let i = 0; i <= index; i++) {
      starHolder[i].classList.add('active');
    }


 countingRating = star.getAttribute('value');

 output.textContent = `Thanks for your rating: ${countingRating}/5`;

  });
});

starBox.addEventListener('click', () => {
  if (countingRating > 0) {
    output.textContent = `Thanks for your ${countingRating} star rating!`;
    output.style.color = '#4CAF50';
  } else {
    output.textContent = `Please select a rating first`;
    output.style.color = '#f44336';
  }
});