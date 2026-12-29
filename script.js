const btn = document.querySelector('.player-btn');
let anchors;
let currFolder;
function secondsToMinutes(sec) {
  const mins = Math.trunc(sec / 60)
  const remainSecs = sec % 60
  const formatedMins = String(mins).padStart(2, '0');
  const formatedSecs = String(remainSecs).padStart(2, '0');
  return `${formatedMins}:${formatedSecs}`
}

// function cleanTitle(filename) {
//   return decodeURIComponent(filename)
//     .replace(/\.[^/.]+$/, '')           // 1. Remove file extension (.mp3)
//     .replace(/\[[^\]]*\]|\([^)]*\)/g, '') // 2. Remove video IDs & brackets like [O5gwxm3NxFU]
//     .split(/\s*[_|–-]\s*/)[0]          // 3. Keep only the main title before _, |, or -
//     .replace(/\s+/g, ' ')               // 4. Clean up extra spaces
//     .trim();
// }
function cleanTitle(filename) {
  let clean = filename;

  try {
    clean = decodeURIComponent(clean);
  } catch (e) {
    clean = clean.replace(/%20/g, ' ');
  }

  return clean
    .replace(/\.[^/.]+$/, '')
    .replace(/\[[^\]]*\]|\([^)]*\)/g, '')
    .replace(/\b(official\s*(music\s*)?video|audio|lyrics|hd|4k|full\s*song|jukebox)\b/gi, '')
    .replace(/[_|]+/g, ' ')
    .replace(/^[-–—\s]+|[-–—\s]+$/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

let SongList;

let songLibrary = document.querySelector(".songList")
songLibrary.innerHTML = ''
async function getSongs(folder) {
  currFolder = folder;
  const res = await fetch(folder);
  const html = await res.text();
  const doc = new DOMParser().parseFromString(html, 'text/html');
  const songLinks = Array.from(doc.querySelectorAll('a'))
    .map(a => a.href)
    .filter(href => href.endsWith('.mp3'));
  let arr = []
  songLibrary.innerHTML = ''
  for (const element of songLinks) {

    arr.push(cleanTitle(element.split(currFolder)[1]))
  }


  for (let i = 0; i < arr.length; i++) {
    let element = arr[i];


    let div = document.createElement("div")
    div.innerText = element
    div.classList.add("song")

    songLibrary.append(div)
    let divs = document.querySelectorAll(".song")
    divs.forEach(e => e.innerHTML = ` <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="24" height="24" color="currentColor"
        fill="none" stroke="currentColor" stroke-width="1.5">
        <circle cx="17.9922" cy="15.75" r="3"></circle>
        <circle cx="5.99219" cy="17.75" r="3"></circle>
        <path
          d="M8.99219 17.75V9.66559M8.99219 9.66559V8.77944C8.99219 7.26371 8.99219 6.50585 9.41578 5.9576C9.83937 5.40936 10.5669 5.22555 12.022 4.85793L16.022 3.84738C18.3099 3.26938 19.4538 2.98038 20.223 3.58727C20.859 4.08907 20.9691 4.99061 20.9882 6.63495M8.99219 9.66559L20.9882 6.63495M20.9922 15.7289V7.76889C20.9922 7.35623 20.9922 6.9793 20.9882 6.63495M20.9882 6.63495L20.9922 6.63394"
          stroke-linecap="round" stroke-linejoin="round"></path>
      </svg> <a class="anchors">${e.innerText}</a>
      <svg class="svg" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="24" height="24"
        color="currentColor" fill="none">
        <circle cx="12" cy="12" r="10" stroke="currentColor" stroke-width="1.5"></circle>
        <path
          d="M9.5 11.1998V12.8002C9.5 14.3195 9.5 15.0791 9.95576 15.3862C10.4115 15.6932 11.0348 15.3535 12.2815 14.6741L13.7497 13.8738C15.2499 13.0562 16 12.6474 16 12C16 11.3526 15.2499 10.9438 13.7497 10.1262L12.2815 9.32594C11.0348 8.6465 10.4115 8.30678 9.95576 8.61382C9.5 8.92086 9.5 9.6805 9.5 11.1998Z"
          fill="currentColor"></path>
      </svg>
      `


    )

  }
  anchors = document.querySelectorAll(".song")
  a = Array.from(anchors)

  SongList = songLinks

  if (a.forEach(e => e.innerHTML.endsWith("<p>play now</p>"))) {

  }
  else {
    a.forEach(e => e.innerHTML += "<p>play now</p>")

  }

  if (anchors.length === songLinks.length) {
    for (let i = 0; i < anchors.length; i++) {
      const element = anchors[i];
      element.href = songLinks[i]

    }
  }
  else {
    throw new Error("Oops something is wrong dear");

  }
  anchors.forEach(el => el.addEventListener("click", (eve) => {
    eve.preventDefault()
    btn.classList.add('playing');
    document.querySelectorAll(".anchors")


    playSong(eve.currentTarget.href)





  }))

  return songLinks



}

let songname = document.querySelector(".songName")
const player = new Audio();

function playSong(songUrl, play = true) {
  player.src = songUrl; // Automatically stops the previous song
  if (play == true) {
    player.play();
  }
  else {
    player.pause()
  }
   
  songname.innerText = (cleanTitle(player.src.split(currFolder)[1]));

  if (songname.innerText.length <= 45) {
    songname.style.bottom = "0px"
  }
  else {
    songname.style.bottom = "0px"
  }
  cardContainer = document.querySelector(".card-container")
}
async function displayfolders() {
  const res = await fetch('/songs');
  const html = await res.text();
  const doc = new DOMParser().parseFromString(html, 'text/html');
  const folderLinks = Array.from(doc.querySelectorAll('a'))
    .map(a => a.href)
  for (let i = 0; i < folderLinks.length; i++) {
    const element = folderLinks[i];
    if (element.includes('/songs/')) {


      let data = await fetch(`${element}/info.json`)
      let res = await data.json()


      cardContainer.innerHTML += `  <div data-folder="${(element.split('/songs/')[1]).toString()}" class="card"> <img src="${element}/cover.jpeg" alt="">
          <div class="play"><img src="/assets/playbtn.svg" alt=""></div>
          <h2>${res.Title}</h2>
          <p>${res.description}</p>`

      document.querySelectorAll(".card").forEach(e =>
        e.addEventListener("click", (async eve => {
          btn.classList.remove("playing")
          
          
          await getSongs(`songs/${eve.currentTarget.dataset.folder}/`)
          playSong(SongList[0], false)


        }))
      )


    }

  }

}

(async () => {
  (await getSongs('songs/favorites/'))
  playSong(SongList[0], false)

  displayfolders()
})();

btn.addEventListener('click', () => {
  if (btn.classList.contains("playing")) {
    player.pause()
     
  }
  else {
    player.play()
  }
  btn.classList.toggle('playing');


});

player.addEventListener("timeupdate", () => {
  if (player.duration) {
    duration = player.duration
    durSec = String(player.duration % 60).padStart(2, "0")

  }
  else {
    duration = "00"
    durSec = "00"
  }
  if (player.currentTime === duration) {
    setTimeout(() => {
      if (SongList.indexOf(SongList[SongList.indexOf(player.currentSrc) + 1]) < 1) {
        playSong(SongList[0])
      }
      else {
        playSong(SongList[SongList.indexOf(player.currentSrc) + 1])
        btn.classList.add('playing');

      }
    }, 2000);
  }
  document.querySelector(".songTime").innerText = `${secondsToMinutes(Math.trunc(player.currentTime))} / ${secondsToMinutes(Math.trunc(duration))}`
  document.querySelector(".circle").style.left = (player.currentTime / duration) * 99 + "%"
})


document.querySelector(".seekbar").addEventListener("click", (e) => {
  let percent = ((e.offsetX / e.target.getBoundingClientRect().width) * 100)
  document.querySelector(".circle").style.left = + percent + "%";
  player.currentTime = player.duration * percent / 100
  // understand the logic

})
document.querySelector(".songbtns .prev").addEventListener("click", () => {

  if ((SongList.indexOf(player.currentSrc) - 1) < 0) {
    playSong(SongList[SongList.length - 1])
    btn.classList.add('playing');

  }
  else {
    playSong(SongList[SongList.indexOf(player.currentSrc) - 1])

  }

})
document.querySelector(".songbtns .next").addEventListener("click", () => {
  btn.classList.add('playing');
  if (SongList.indexOf(SongList[SongList.indexOf(player.currentSrc) + 1]) < 1) {
    playSong(SongList[0])
  }
  else {
    playSong(SongList[SongList.indexOf(player.currentSrc) + 1])
    btn.classList.add('playing');

  }

})
document.querySelector(".slide").addEventListener("click", () => {

  document.querySelector(".slide").classList.toggle("thirty")
  document.querySelector(".left").classList.toggle("minus")

})
document.addEventListener("keydown", (event) => {
  event.preventDefault
  if (event.key === "ArrowLeft") {
    if (btn.classList.contains("playing")) {
      player.currentTime -= 5

    }
  }
  if (event.key === "ArrowRight") {
    if (btn.classList.contains("playing")) {
      player.currentTime += 5
    }

  }


});


document.querySelector(".vertical").addEventListener("input", (e)=>{
  player.volume = e.currentTarget.value/100
  
})
document.querySelector(".vol-btn").addEventListener("dblclick", (e)=>{
  e.currentTarget.classList.toggle("updown")    
  
  if(e.currentTarget.classList.contains("updown")){
    document.querySelector(".vertical").value = 0
    player.volume = 0
  }
  else{
    document.querySelector(".vertical").value = 50
    player.volume = 0.5
  }
})




document.querySelector('.vol-btn').addEventListener('click', ()=>{
  document.querySelector('.vertical').style.opacity = 1
  setTimeout(() => {
    if(document.querySelector('.vertical').style.opacity = 1){
      document.querySelector('.vertical').style.opacity = 0
    }
  }, 5000);

})
