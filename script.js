const question = document.getElementById('question');
const questionText = document.getElementById('questionText');
const yesBtn = document.getElementById('yesBtn');
const noBtn = document.getElementById('noBtn');
const heartContainer = document.getElementById('heartContainer');
const heart = document.getElementById('heart');
const message = document.getElementById('message');

const text = `"Happy 1st Monthsarry, Pancake ko! 🥞❤️"

Thank you for being my sweetest person. I’m so lucky to have you — here’s to many more months filled with love, laughter, and pancakes together 💕 

I Love you po Pancake muaaahhhhh!!!!!`;

yesBtn.addEventListener('click', () => {
  question.style.opacity = '0';
  setTimeout(() => {
    question.style.display = 'none';
    heartContainer.style.display = 'block';
  }, 500);
});

noBtn.addEventListener('click', () => {
  // show "ah talaga ba???" temporarily
  questionText.textContent = 'ah talaga ba??? 😭';
  yesBtn.style.display = 'none';
  noBtn.style.display = 'none';

  setTimeout(() => {
    questionText.textContent = 'Mahal mo ba ako? 💘';
    yesBtn.style.display = 'inline-block';
    noBtn.style.display = 'inline-block';
  }, 1200);
});

heart.addEventListener('click', () => {
  heart.style.opacity = '0';
  heart.style.transform = 'scale(0.5)';
  
  setTimeout(() => {
    heartContainer.style.display = 'none';
    message.style.display = 'block';
    typeMessage(text, message, 40);
  }, 600);
});

function typeMessage(text, element, speed) {
  let i = 0;
  function typing() {
    if (i < text.length) {
      element.textContent += text.charAt(i);
      i++;
      setTimeout(typing, speed);
    }
  }
  typing();
}
