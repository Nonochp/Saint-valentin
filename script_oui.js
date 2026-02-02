let musicPlaying = false;

function toggleMusic() {
    const musicButton = document.getElementById('toggleMusic');
    const youtubeEmbed = document.getElementById('youtubeEmbed');
    
    if (musicPlaying) {
        youtubeEmbed.innerHTML = '';
        musicButton.textContent = '🔊 Music';
        musicPlaying = false;
    } else {
        youtubeEmbed.innerHTML = '<iframe width="0" height="0" src="https://www.youtube.com/embed/VpEITQDQRec?autoplay=1&loop=1&playlist=VpEITQDQRec&start=3" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>';
        musicButton.textContent = '🔇 Mute';
        musicPlaying = true;
    }
}