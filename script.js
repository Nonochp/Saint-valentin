const messages = [
    "T'es sur?",
    "Vraiment sur??",
    "Pour de vrai?",
    "Orh aller...",
    "Pense bien par contre!",
    "Dit encore non on verra...",
    "Je crois ta pas bien compris",
    "Tu joue avec mes couiile la",
    "Aze t'es chaude ???",
    " En sah ????????? "
];

let messageIndex = 0;
let musicPlaying = false;

function handleNoClick() {
    const noButton = document.querySelector('.no-button');
    const yesButton = document.querySelector('.yes-button');
    noButton.textContent = messages[messageIndex];
    messageIndex = (messageIndex + 1) % messages.length;
    const currentSize = parseFloat(window.getComputedStyle(yesButton).fontSize);
    yesButton.style.fontSize = `${currentSize * 1.5}px`;
}

function handleYesClick() {
    window.location.href = "oui.html";
}

function toggleMusic() {
    const musicButton = document.getElementById('toggleMusic');
    const youtubeEmbed = document.getElementById('youtubeEmbed');
    
    if (musicPlaying) {
        youtubeEmbed.innerHTML = '';
        musicButton.textContent = 'ðŸ”Š Music';
        musicPlaying = false;
    } else {
        youtubeEmbed.innerHTML = '<iframe width="0" height="0" src="https://www.youtube.com/embed/VpEITQDQRec?autoplay=1&loop=1&playlist=VpEITQDQRec&start=3" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>';
        musicButton.textContent = 'ðŸ”‡ Mute';
        musicPlaying = true;
    }
}