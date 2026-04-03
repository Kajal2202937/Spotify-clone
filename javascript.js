async function getsongs(){
    try{
    let a = await fetch("http://127.0.0.1:5500/songs/")
    let response = await a.text();
    let div = document.createElement("div")
    div.innerHTML = response;
    let as = div.getElementsByTagName("a")
    let songs=[]
    for (let index = 0; index < as.length; index++) {
        const element = as[index];
        if(element.href.endsWith(".mp3")){
            songs.push(element.href.split("/songs/")[1]);
        }
    }
    return songs
}
    catch (err) {
        console.error("Failed to fetch songs", err);
        return [];
    }
}
// let currentSong = new Audio();
// const playMusic = ()=>{
//     // let audio = new Audio("/songs/" + track)
//     // currentSong.src = "songs/Point%20of%20View%20-%20Karan%20Aujla.mp3"
//     let currentSong= new Audio("songs/Point%20of%20View%20-%20Karan%20Aujla.mp3");
//     currentSong.play()
// }

// const playMusic1 = ()=>{
//     // let audio = new Audio("/songs/" + track)
//     // currentSong.src = "songs/Point%20of%20View%20-%20Karan%20Aujla.mp3"
//     let currentSong1 = new Audio("songs/Agar%20Tum%20Saath%20Ho.mp3");
//     currentSong1.play()
// }


let playMusic = (track) => {
    let currentSong = new Audio("/songs/" + track);
    currentSong.play();
}



async function main(){
    //get the list of all the songs
    let songs = await getsongs()
    console.log(songs)

    let songUl =document.querySelector(".songlist").getElementsByTagName("ul")[0]
    for (const song of songs) {
        songUl.innerHTML=songUl.innerHTML+=`<li> 
        <img class="invert" src="music.svg" alt="">
        <div class="info">
            <div>${song.replaceAll("%20"," ").replaceAll("_"," ").replaceAll(".mp3"," ")}</div>
        </div>
        <div class="playnow">
            <span>Play now</span>
            <img class="invert" src="play.svg" alt="">
        </div>
        </li>`;
    }
    // Attach an eventlistener to each song
    Array.from(document.querySelector(".songlist").getElementsByTagName("li")).forEach((e,i)=>{
        e.addEventListener("click",()=>{
            console.log(e.querySelector(".info").firstElementChild.innerHTML);
            playMusic(songs[i]);
        })
    })
} 
  
 main()
