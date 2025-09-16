// Sample dataset: country -> song (you can expand later)
const songs = {
  "USA": {
    title: "Cruel Summer",
    artist: "Taylor Swift",
    embed: "https://open.spotify.com/embed/track/1BxfuPKGuaTgP7aM0Bbdwr"
  },
  "India": {
    title: "Heeriye",
    artist: "Arijit Singh",
    embed: "https://open.spotify.com/embed/track/4RCWB3V8V0dignt99LZ8vH"
  },
  "Brazil": {
    title: "Tá OK",
    artist: "DENNIS, Kevin O Chris",
    embed: "https://open.spotify.com/embed/track/0ht7urMup8qeFLj5U8pK4G"
  },
  "UK": {
    title: "Dance The Night",
    artist: "Dua Lipa",
    embed: "https://open.spotify.com/embed/track/7fbrGaHYVDmfr7KoLIZnQ7"
  },
  "Japan": {
    title: "Idol",
    artist: "YOASOBI",
    embed: "https://open.spotify.com/embed/track/3AOj0tRNWq5bh7yFhC7x7h"
  }
};

// Function to pick random country + song
function getRandomSong() {
  const countries = Object.keys(songs);
  const randomCountry = countries[Math.floor(Math.random() * countries.length)];
  const song = songs[randomCountry];

  document.getElementById("countryName").textContent = `🎵 ${randomCountry}`;
  document.getElementById("songInfo").innerHTML = `
    <h3>${song.title} - ${song.artist}</h3>
    <iframe src="${song.embed}" width="300" height="80" frameborder="0" allow="autoplay; clipboard-write; encrypted-media; picture-in-picture"></iframe>
  `;
}

// Add event listener to button
document.getElementById("spinBtn").addEventListener("click", getRandomSong);
