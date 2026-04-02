const title = document.querySelector('.title')
const text = [...'if you have disability  😔'];
for (let index = 0; index < text.length; index++) {
  if (text[index] !== ' ') {
    title.innerHTML += `<span>${text[index]}<span/>`
  } else {
    title.innerHTML += `<span style='margin-right: 20px;'><span/>`
  }
}

const textElements = document.querySelectorAll('.title span');
textElements.forEach((element) => {
  const randomDelay = Math.random() * 3; // Menghasilkan delay acak antara 0 hingga 3 detik
  element.style.animationDelay = `${randomDelay}s`;
});


const btn = document.querySelector('.btn');
const sound = document.getElementById('clickSound');

btn.addEventListener('click', (e) => {
    e.preventDefault(); 
    
    if (sound) {
        sound.play().catch(() => console.log("Audio play failed"));
    }

    setTimeout(() => {
        window.location.href = "flower.html";
    }, 1000); 
});