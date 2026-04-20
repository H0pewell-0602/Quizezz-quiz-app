import {timeConvert, restartQuiz, volumeControl,quitQuiz, updateAllVolumes} from "./control.js";
import {soundManager} from "./sound.js";

const musicQuizezz = [
  { question: "Which music genre originated in Jamaica?", options: ["Reggae","Jazz","Rock","Hip Hop"], correctAnswer: 0 },
  { question: "Which instrument has 88 keys?", options: ["Guitar","Piano","Violin","Drums"], correctAnswer: 1 },
  { question: "Who is known as the King of Pop?", options: ["Prince","Elvis Presley","Michael Jackson","Drake"], correctAnswer: 2 },
  { question: "Which clef is commonly used for treble voices?", options: ["Bass","Alto","Tenor","Treble"], correctAnswer: 3 },
  { question: "Which genre is associated with DJs and clubs?", options: ["Classical","EDM","Jazz","Country"], correctAnswer: 1 },
  { question: "What device is used to control volume?", options: ["Fader","Microphone","Speaker","Cable"], correctAnswer: 0 },
  { question: "Which instrument is part of a drum kit?", options: ["Flute","Snare","Viola","Trumpet"], correctAnswer: 1 },
  { question: "Which music format came before CDs?", options: ["MP3","Vinyl","Streaming","USB"], correctAnswer: 1 },
  { question: "Which artist released the album 'Thriller'?", options: ["Madonna","Michael Jackson","Stevie Wonder","Usher"], correctAnswer: 1 },
  { question: "Which genre uses turntables?", options: ["Hip Hop","Rock","Classical","Folk"], correctAnswer: 0 },

  { question: "What does BPM stand for?", options: ["Beats Per Minute","Bass Per Mix","Beats Per Melody","Balance Per Measure"], correctAnswer: 0 },
  { question: "Which instrument uses reeds?", options: ["Piano","Saxophone","Drums","Trumpet"], correctAnswer: 1 },
  { question: "Which music genre features heavy guitar riffs?", options: ["Pop","Metal","Jazz","Reggae"], correctAnswer: 1 },
  { question: "What is a DJ primarily responsible for?", options: ["Singing","Mixing music","Writing lyrics","Playing guitar"], correctAnswer: 1 },
  { question: "Which artist is known for reggae music?", options: ["Bob Marley","Eminem","Adele","Kanye West"], correctAnswer: 0 },
  { question: "Which symbol raises a note by a half step?", options: ["Flat","Sharp","Natural","Rest"], correctAnswer: 1 },
  { question: "Which instrument is string-based?", options: ["Drums","Flute","Guitar","Trumpet"], correctAnswer: 2 },
  { question: "Which genre is associated with improvisation?", options: ["Jazz","Pop","EDM","Rock"], correctAnswer: 0 },
  { question: "Which device converts sound to electrical signals?", options: ["Speaker","Microphone","Amplifier","Mixer"], correctAnswer: 1 },
  { question: "What is the role of a producer?", options: ["Mix songs","Manage artists","Create beats","Oversee music creation"], correctAnswer: 3 },

  { question: "Which genre originated in the Bronx?", options: ["Hip Hop","Jazz","Rock","EDM"], correctAnswer: 0 },
  { question: "Which instrument is played with a bow?", options: ["Guitar","Violin","Drums","Piano"], correctAnswer: 1 },
  { question: "What does EQ adjust?", options: ["Tempo","Pitch","Frequency","Volume"], correctAnswer: 2 },
  { question: "Which artist is known for pop music?", options: ["Taylor Swift","Metallica","Miles Davis","Bob Marley"], correctAnswer: 0 },
  { question: "What is a chorus in a song?", options: ["Intro","Verse","Repeated section","Outro"], correctAnswer: 2 },
  { question: "Which genre uses orchestras?", options: ["EDM","Classical","Hip Hop","Rock"], correctAnswer: 1 },
  { question: "Which device boosts audio signals?", options: ["Microphone","Amplifier","Cable","Speaker"], correctAnswer: 1 },
  { question: "Which genre often uses synthesizers?", options: ["Folk","EDM","Blues","Country"], correctAnswer: 1 },
  { question: "Which instrument keeps rhythm?", options: ["Violin","Drums","Flute","Saxophone"], correctAnswer: 1 },
  { question: "What does a metronome measure?", options: ["Pitch","Tempo","Volume","Tone"], correctAnswer: 1 },

  { question: "Which music platform is for streaming?", options: ["Spotify","CD","Cassette","Vinyl"], correctAnswer: 0 },
  { question: "Which genre is acoustic-based?", options: ["Rock","Folk","EDM","Hip Hop"], correctAnswer: 1 },
  { question: "What is mastering in music?", options: ["Recording","Final audio polish","Songwriting","Mixing tracks"], correctAnswer: 1 },
  { question: "Which artist is associated with rap?", options: ["Eminem","Adele","Mozart","Elvis"], correctAnswer: 0 },
  { question: "Which instrument uses valves?", options: ["Trumpet","Guitar","Drums","Violin"], correctAnswer: 0 },
  { question: "What is live music?", options: ["Recorded","Performed in real time","Auto-tuned","Remixed"], correctAnswer: 1 },
  { question: "Which genre is electronic-based?", options: ["EDM","Jazz","Classical","Blues"], correctAnswer: 0 },
  { question: "What does a mixer do?", options: ["Plays music","Combines audio signals","Stores files","Controls lights"], correctAnswer: 1 },
  { question: "Which artist is known for R&B?", options: ["Usher","Metallica","Mozart","Coldplay"], correctAnswer: 0 },
  { question: "Which music role focuses on lyrics?", options: ["Producer","Composer","Songwriter","DJ"], correctAnswer: 2 }
];

const travelQuizezz = [
  { question: "Which city in SA was voted number 1 internationally?", options: ["Cape Town","Johannesburg","Durban","Pretoria"], correctAnswer: 0 },
  { question: "What is the capital city of South Africa?", options: ["Cape Town","Johannesburg","Durban","Pretoria"], correctAnswer: 3 },
  { question: "Which city is known for Table Mountain?", options: ["Cape Town","Johannesburg","Durban","Pretoria"], correctAnswer: 0 },
  { question: "Which city is called the 'Big Apple'?", options: ["New York","Los Angeles","Chicago","Houston"], correctAnswer: 0 },
  { question: "Which city is famous for the Golden Gate Bridge?", options: ["San Francisco","Chicago","Miami","Seattle"], correctAnswer: 0 },
  { question: "Which city is known for the Eiffel Tower?", options: ["Paris","London","Rome","Berlin"], correctAnswer: 0 },
  { question: "Which country is known for the Great Wall?", options: ["China","Japan","India","Korea"], correctAnswer: 0 },
  { question: "Which city is famous for its canals in Venice?", options: ["Italy","France","Spain","Greece"], correctAnswer: 0 },
  { question: "Which city is known for the Opera House?", options: ["Sydney","Toronto","Berlin","Moscow"], correctAnswer: 0 },
  { question: "Which country has the city of Dubai?", options: ["UAE","Saudi Arabia","Qatar","Oman"], correctAnswer: 0 },

  { question: "Which river runs through London?", options: ["Thames","Seine","Nile","Danube"], correctAnswer: 0 },
  { question: "Which country is famous for the pyramids?", options: ["Egypt","Mexico","Peru","Greece"], correctAnswer: 0 },
  { question: "Which desert is the largest in the world?", options: ["Sahara","Kalahari","Gobi","Mojave"], correctAnswer: 0 },
  { question: "Which continent is Brazil in?", options: ["South America","Africa","Europe","Asia"], correctAnswer: 0 },
  { question: "What currency is used in Japan?", options: ["Yen","Dollar","Euro","Rupee"], correctAnswer: 0 },
  { question: "Which country is famous for its canals in Amsterdam?", options: ["Netherlands","France","Italy","Germany"], correctAnswer: 0 },
  { question: "Which city is called the 'City of Angels'?", options: ["Los Angeles","Tokyo","Paris","Cairo"], correctAnswer: 0 },
  { question: "Which city is famous for its bridge named 'Tower Bridge'?", options: ["London","Paris","Rome","Berlin"], correctAnswer: 0 },
  { question: "Which country is known for the Taj Mahal?", options: ["India","Pakistan","Bangladesh","Sri Lanka"], correctAnswer: 0 },
  { question: "Which country is known for its safari parks?", options: ["South Africa","Canada","Norway","Chile"], correctAnswer: 0 },

  { question: "Which city is famous for the Colosseum?", options: ["Rome","Athens","Istanbul","Paris"], correctAnswer: 0 },
  { question: "Which country is home to the city of Bangkok?", options: ["Thailand","Vietnam","Cambodia","Laos"], correctAnswer: 0 },
  { question: "Which city is famous for its carnival festival?", options: ["Rio de Janeiro","New York","London","Tokyo"], correctAnswer: 0 },
  { question: "Which country is known for the Northern Lights?", options: ["Norway","Spain","Italy","France"], correctAnswer: 0 },
  { question: "Which city is known for the Kremlin?", options: ["Moscow","Beijing","Paris","Berlin"], correctAnswer: 0 },
  { question: "Which country is famous for sushi?", options: ["Japan","China","Korea","Thailand"], correctAnswer: 0 },
  { question: "Which city is known for its famous Wall Street?", options: ["New York","Chicago","Los Angeles","Miami"], correctAnswer: 0 },
  { question: "Which country has the city of Reykjavik?", options: ["Iceland","Ireland","Finland","Norway"], correctAnswer: 0 },
  { question: "Which city is known as the 'City of Love'?", options: ["Paris","Rome","Venice","Florence"], correctAnswer: 0 },
  { question: "Which country has the city of Marrakech?", options: ["Morocco","Algeria","Egypt","Tunisia"], correctAnswer: 0 },

  { question: "Which city is known for the Statue of Liberty?", options: ["New York","Washington","Boston","Philadelphia"], correctAnswer: 0 },
  { question: "Which country is known for the Sahara Desert?", options: ["Algeria","Canada","Russia","India"], correctAnswer: 0 },
  { question: "Which city is famous for the Sagrada Familia?", options: ["Barcelona","Madrid","Lisbon","Seville"], correctAnswer: 0 },
  { question: "Which city is known for the ancient ruins of Machu Picchu?", options: ["Peru","Chile","Brazil","Argentina"], correctAnswer: 0 },
  { question: "Which country is known for its fjords?", options: ["Norway","Sweden","Finland","Denmark"], correctAnswer: 0 },
  { question: "Which city is famous for its annual Oktoberfest festival?", options: ["Munich","Vienna","Prague","Zurich"], correctAnswer: 0 },
  { question: "Which country has the city of Santiago?", options: ["Chile","Spain","Portugal","Mexico"], correctAnswer: 0 },
  { question: "Which city is famous for the city of Petra?", options: ["Jordan","Israel","Egypt","Lebanon"], correctAnswer: 0 },
  { question: "Which country is known for the Great Barrier Reef?", options: ["Australia","New Zealand","Fiji","Indonesia"], correctAnswer: 0 },
  { question: "Which city is famous for the Red Square?", options: ["Moscow","Beijing","Tokyo","Seoul"], correctAnswer: 0 }
];


const historyQuizezz = [
  { question: "First Man to walk on the moon?", options: ["Neil Armstrong","Buzz Aldrin","Yuri Gagarin","Michael Collins"], correctAnswer: 0 },
  { question: "Who was the first president of the United States?", options: ["George Washington","Abraham Lincoln","John Adams","Thomas Jefferson"], correctAnswer: 0 },
  { question: "Which war was fought between the North and South in the US?", options: ["World War I","Civil War","Korean War","Vietnam War"], correctAnswer: 1 },
  { question: "Which empire built the Colosseum?", options: ["Greek","Roman","Egyptian","Persian"], correctAnswer: 1 },
  { question: "What year did World War II end?", options: ["1940","1945","1950","1955"], correctAnswer: 1 },
  { question: "Who was the famous civil rights leader who said 'I have a dream'?", options: ["Malcolm X","Martin Luther King Jr.","Nelson Mandela","Mahatma Gandhi"], correctAnswer: 1 },
  { question: "Who discovered America in 1492?", options: ["Christopher Columbus","Marco Polo","Ferdinand Magellan","Vasco da Gama"], correctAnswer: 0 },
  { question: "Which ancient city was buried by a volcanic eruption?", options: ["Pompeii","Athens","Cairo","Rome"], correctAnswer: 0 },
  { question: "Which famous queen ruled Egypt?", options: ["Cleopatra","Nefertiti","Hatshepsut","Isis"], correctAnswer: 0 },
  { question: "What was the name of the ship that carried the Pilgrims to America?", options: ["Mayflower","Santa Maria","Endeavour","Titanic"], correctAnswer: 0 },

  { question: "Which leader fought apartheid in South Africa?", options: ["Nelson Mandela","Cecil Rhodes","Robert Mugabe","Julius Nyerere"], correctAnswer: 0 },
  { question: "Which war ended in 1918?", options: ["World War I","World War II","Cold War","Korean War"], correctAnswer: 0 },
  { question: "Which country was ruled by Napoleon?", options: ["Spain","France","Germany","Italy"], correctAnswer: 1 },
  { question: "Which year did the Berlin Wall fall?", options: ["1989","1979","1999","1969"], correctAnswer: 0 },
  { question: "Which country launched the first human into space?", options: ["USA","China","Russia","Japan"], correctAnswer: 2 },
  { question: "What was the major ship that sank in 1912?", options: ["Titanic","Lusitania","Bismarck","Queen Mary"], correctAnswer: 0 },
  { question: "Which document declared US independence?", options: ["Bill of Rights","Constitution","Declaration of Independence","Emancipation Proclamation"], correctAnswer: 2 },
  { question: "Who invented the light bulb?", options: ["Thomas Edison","Nikola Tesla","Alexander Graham Bell","Isaac Newton"], correctAnswer: 0 },
  { question: "Which country did the ancient Greeks live in?", options: ["Greece","Turkey","Italy","Spain"], correctAnswer: 0 },
  { question: "What was the name of the ancient trade route across Asia?", options: ["Silk Road","Spice Route","Amber Road","Tea Route"], correctAnswer: 0 },

  { question: "Which ancient civilization built the pyramids?", options: ["Egypt","Greece","Rome","China"], correctAnswer: 0 },
  { question: "Which war was fought between 1939 and 1945?", options: ["World War I","World War II","Korean War","Vietnam War"], correctAnswer: 1 },
  { question: "Who was the first woman to fly solo across the Atlantic?", options: ["Amelia Earhart","Marie Curie","Rosa Parks","Harriet Tubman"], correctAnswer: 0 },
  { question: "Who was the first black president of South Africa?", options: ["Nelson Mandela","Thabo Mbeki","Jacob Zuma","Cyril Ramaphosa"], correctAnswer: 0 },
  { question: "Which famous ship sailed around the world in 1522?", options: ["Victoria","Endeavour","Santa Maria","Beagle"], correctAnswer: 0 },
  { question: "What was the name of the ancient Greek city destroyed by a volcano?", options: ["Pompeii","Athens","Sparta","Thebes"], correctAnswer: 0 },
  { question: "Which country was once ruled by the British Empire?", options: ["India","France","Spain","Italy"], correctAnswer: 0 },
  { question: "Who was the first emperor of Rome?", options: ["Augustus","Julius Caesar","Nero","Caligula"], correctAnswer: 0 },
  { question: "Which war was fought in the 1800s between Britain and China?", options: ["Opium Wars","World War I","Korean War","Vietnam War"], correctAnswer: 0 },
  { question: "Which US president was assassinated in 1963?", options: ["John F. Kennedy","Abraham Lincoln","George Washington","Theodore Roosevelt"], correctAnswer: 0 },

  { question: "Which famous scientist developed the theory of relativity?", options: ["Albert Einstein","Isaac Newton","Galileo","Nikola Tesla"], correctAnswer: 0 },
  { question: "Which country did the Roman Empire start in?", options: ["Italy","Greece","Spain","France"], correctAnswer: 0 },
  { question: "Which revolution began in 1789?", options: ["French Revolution","American Revolution","Russian Revolution","Chinese Revolution"], correctAnswer: 0 },
  { question: "Which war was fought from 1950 to 1953?", options: ["Korean War","World War II","Vietnam War","Cold War"], correctAnswer: 0 },
  { question: "Which ancient civilization created the first written language?", options: ["Sumerians","Romans","Greeks","Aztecs"], correctAnswer: 0 },
  { question: "Which country was the home of the Samurai?", options: ["Japan","China","Korea","Vietnam"], correctAnswer: 0 },
  { question: "Who led the Indian independence movement?", options: ["Mahatma Gandhi","Nelson Mandela","Martin Luther King Jr.","Abraham Lincoln"], correctAnswer: 0 },
  { question: "Which ancient city was famous for its library?", options: ["Alexandria","Athens","Rome","Carthage"], correctAnswer: 0 },
  { question: "Which empire was ruled by Genghis Khan?", options: ["Mongol Empire","Roman Empire","Ottoman Empire","Persian Empire"], correctAnswer: 0 },
  { question: "Which famous king built the Taj Mahal?", options: ["Shah Jahan","Akbar","Babur","Aurangzeb"], correctAnswer: 0 }
];


const mixedQuizezz = [
  { question: "Which music genre originated in Jamaica?", options: ["Reggae","Jazz","Rock","Hip Hop"], correctAnswer: 0 },
  { question: "What is the capital city of South Africa?", options: ["Cape Town","Johannesburg","Durban","Pretoria"], correctAnswer: 3 },
  { question: "Who was the first president of the United States?", options: ["George Washington","Abraham Lincoln","John Adams","Thomas Jefferson"], correctAnswer: 0 },
  { question: "Which instrument has 88 keys?", options: ["Guitar","Piano","Violin","Drums"], correctAnswer: 1 },
  { question: "Which city is known for Table Mountain?", options: ["Cape Town","Johannesburg","Durban","Pretoria"], correctAnswer: 0 },
  { question: "What does BPM stand for?", options: ["Beats Per Minute","Bass Per Mix","Beats Per Melody","Balance Per Measure"], correctAnswer: 0 },
  { question: "Which war was fought between the North and South in the US?", options: ["World War I","Civil War","Korean War","Vietnam War"], correctAnswer: 1 },
  { question: "Which instrument uses reeds?", options: ["Piano","Saxophone","Drums","Trumpet"], correctAnswer: 1 },
  { question: "Which country is famous for the Eiffel Tower?", options: ["Italy","France","Spain","Germany"], correctAnswer: 1 },
  { question: "Which music genre features heavy guitar riffs?", options: ["Pop","Metal","Jazz","Reggae"], correctAnswer: 1 },

  { question: "Who is known as the King of Pop?", options: ["Prince","Elvis Presley","Michael Jackson","Drake"], correctAnswer: 2 },
  { question: "Which city is called the 'Big Apple'?", options: ["New York","Los Angeles","Chicago","Houston"], correctAnswer: 0 },
  { question: "Which ancient city was buried by a volcanic eruption?", options: ["Pompeii","Athens","Cairo","Rome"], correctAnswer: 0 },
  { question: "What is a chorus in a song?", options: ["Intro","Verse","Repeated section","Outro"], correctAnswer: 2 },
  { question: "Which country has the city of Dubai?", options: ["Saudi Arabia","UAE","Qatar","Oman"], correctAnswer: 1 },
  { question: "Which genre uses orchestras?", options: ["EDM","Classical","Hip Hop","Rock"], correctAnswer: 1 },
  { question: "Who discovered America in 1492?", options: ["Christopher Columbus","Marco Polo","Ferdinand Magellan","Vasco da Gama"], correctAnswer: 0 },
  { question: "Which device converts sound to electrical signals?", options: ["Speaker","Microphone","Amplifier","Mixer"], correctAnswer: 1 },
  { question: "Which country is famous for the pyramids?", options: ["Mexico","Egypt","Peru","Greece"], correctAnswer: 1 },
  { question: "Which music platform is for streaming?", options: ["Spotify","CD","Cassette","Vinyl"], correctAnswer: 0 },

  { question: "Which city is famous for the Golden Gate Bridge?", options: ["San Francisco","Chicago","Miami","Seattle"], correctAnswer: 0 },
  { question: "Which leader fought apartheid in South Africa?", options: ["Nelson Mandela","Cecil Rhodes","Robert Mugabe","Julius Nyerere"], correctAnswer: 0 },
  { question: "Which country is known for the Great Wall?", options: ["China","Japan","India","Korea"], correctAnswer: 0 },
  { question: "Which music genre is associated with DJs and clubs?", options: ["Classical","EDM","Jazz","Country"], correctAnswer: 1 },
  { question: "Which city is known for the Opera House?", options: ["Sydney","Toronto","Berlin","Moscow"], correctAnswer: 0 },
  { question: "Which country launched the first human into space?", options: ["USA","China","Russia","Japan"], correctAnswer: 2 },
  { question: "Which genre is associated with improvisation?", options: ["Jazz","Pop","EDM","Rock"], correctAnswer: 0 },
  { question: "Which city is known for the Eiffel Tower?", options: ["Paris","London","Rome","Berlin"], correctAnswer: 0 },
  { question: "Which ancient civilization built the pyramids?", options: ["Egypt","Greece","Rome","China"], correctAnswer: 0 },
  { question: "Which symbol raises a note by a half step?", options: ["Flat","Sharp","Natural","Rest"], correctAnswer: 1 },

  { question: "Which city is famous for its canals in Venice?", options: ["Italy","France","Spain","Greece"], correctAnswer: 0 },
  { question: "Which war ended in 1918?", options: ["World War I","World War II","Cold War","Korean War"], correctAnswer: 0 },
  { question: "Which instrument is string-based?", options: ["Drums","Flute","Guitar","Trumpet"], correctAnswer: 2 },
  { question: "Which city is known for its canals in Amsterdam?", options: ["Netherlands","France","Italy","Germany"], correctAnswer: 0 },
  { question: "What does EQ adjust?", options: ["Tempo","Pitch","Frequency","Volume"], correctAnswer: 2 },
  { question: "Which country is famous for its safari parks?", options: ["South Africa","Canada","Norway","Chile"], correctAnswer: 0 },
  { question: "Which music platform is for streaming?", options: ["Spotify","CD","Cassette","Vinyl"], correctAnswer: 0 },
  { question: "Which city is known for the Kremlin?", options: ["Moscow","Beijing","Paris","Berlin"], correctAnswer: 0 },
  { question: "Which device boosts audio signals?", options: ["Microphone","Amplifier","Cable","Speaker"], correctAnswer: 1 },
  { question: "Which war was fought from 1950 to 1953?", options: ["Korean War","World War II","Vietnam War","Cold War"], correctAnswer: 0 }
];


const quizScreen = document.querySelector(".quiz");

/* const optionOne = document.querySelector(".opt-1");
const optionTwo = document.querySelector(".opt-2");
const optionThree = document.querySelector(".opt-3");
const optionFour = document.querySelector(".opt-4"); */

const optionArray = [document.querySelector(".opt-1"),document.querySelector(".opt-2"),document.querySelector(".opt-3"),document.querySelector(".opt-4")];

const buttonSection = document.querySelector(".answer-cards-sec");

const smallCircle = document.querySelector(".small-circle");
const countDownCircle = document.querySelector(".count-down-circle");


let quizLength = 10;
let quizezz;
let space;
let correctAns = 0;

let gameTimer = 0;
let gameIntervalId = null;

function startGame() {
  if ( gameIntervalId !== null) return;
  gameIntervalId = setInterval(
    () => {
      gameTimer++;
    }, 1000
  )
};

if ( localStorage.getItem("topic") === "music") {

  space = Math.floor(Math.random() * (musicQuizezz.length - 9));
  quizezz = musicQuizezz.slice(space, quizLength +  space);
}
else if ( localStorage.getItem("topic") === "travel") {

  space = Math.floor(Math.random() * (travelQuizezz.length - 9));
  quizezz = travelQuizezz.slice(space, quizLength + space);
}
else if ( localStorage.getItem("topic") === "history") {

  space = Math.floor(Math.random() * (historyQuizezz.length - 9));
  quizezz = historyQuizezz.slice(space, quizLength + space);
}
else if ( localStorage.getItem("topic") === "mixed") {

  space = Math.floor(Math.random() * (mixedQuizezz.length - 9));
  quizezz = mixedQuizezz.slice(space, quizLength + space);
};

const tenSecondTimer = document.querySelector(".ten-second-timer");
const progressBar = document.querySelector(".progress-bar");

let time = 10;
let quizNo = 0;
let progress;
const totalTime = 10;
let angle;

function randomizeOption(array) {
  const arrayCopy = structuredClone(array);

  for ( let i = arrayCopy.length - 1; i > 0; i--) {
    let j = Math.floor( Math.random() * (i+1));
    [arrayCopy[i], arrayCopy[j]] = [arrayCopy[j], arrayCopy[i]];
  }
  return arrayCopy;
}

function renderQuiz() {

  quizScreen.textContent = quizezz[quizNo].question;
  
  const randomOptionsArray = randomizeOption(quizezz[quizNo].options);

  for (let j = 0; j < 4; j++) {
      optionArray[j].textContent = randomOptionsArray[j];
    }
  
  /* optionOne.textContent = quizezz[quizNo].options[0];
  optionTwo.textContent = quizezz[quizNo].options[1];
  optionThree.textContent = quizezz[quizNo].options[2];
  optionFour.textContent = quizezz[quizNo].options[3];
 */
  let progressWidth = ((quizNo + 1) / quizLength) * 486;
  progressBar.setAttribute( "width", `${progressWidth}px`);

};

/* 
let intervalID = null;

function startTimer() {
  if ( intervalID !== null) return;
  intervalID = setInterval(
    () => {

        tenSecondTimer.textContent = time; */
        
        /* const timeEllapsed = 10 - time; */
        
        /* const ellapsed = (cuttentTime - startingTime)
        progress = timeEllapsed / totalTime;
        angle = ((progress * 360) * (Math.PI / 180)) - (Math.PI/2)
        
        const r= 27.5;
        let x = 32.5 + r * Math.cos(angle);
        let y = 32.5 + r * Math.sin(angle);

        smallCircle.setAttribute("cx", x);
        smallCircle.setAttribute("cy", y);

        const circumference = 2 * Math.PI * r;
        countDownCircle.setAttribute("stroke-dashoffset", circumference * ( 1 - progress )); */

/*       if ( time === 0 ) {

          clearInterval(intervalID);
          intervalID = null;
  
          setTimeout( ()=> {
            goToNextQuiz();
          }, 500);
          return;
        }

        time --;
    }, 1000
)
} */

let zero;
let clockDuration = 10000;
let reqId;
let pausedAt = 0;
let paused;

function startTimer() {
  requestAnimationFrame(setZero);
  function setZero(timestamp) {
    zero = timestamp - pausedAt;
    paused = false;
    timerControl(timestamp);
  }
}

function timerControl(timestamp) {
  if (paused === true) return;

  const value = timestamp - zero;
  const progress = value/clockDuration;
    
  let remaining;
  let countDown;
  remaining = clockDuration - value;

  countDown = Math.max( 0, Math.ceil( remaining / 1000));
  tenSecondTimer.textContent = countDown;
  angle = ((progress * 360) * (Math.PI / 180)) - (Math.PI/2)

  const r= 27.5;
  let x = 32.5 + r * Math.cos(angle);
  let y = 32.5 + r * Math.sin(angle);

  smallCircle.setAttribute("cx", x);
  smallCircle.setAttribute("cy", y);

  const circumference = 2 * Math.PI * r;
  countDownCircle.setAttribute("stroke-dashoffset", circumference * ( 1 - progress )); 

  if (value <= clockDuration ) {
    reqId = requestAnimationFrame( (t) => timerControl(t));
  }

  if (countDown === 0) {
    
    setTimeout( () => {
      goToNextQuiz()
    }, 500)
  };
  return;

}

setTimeout( ()=> {

  renderQuiz(quizNo);
  startTimer();
  startGame();

}, 1200);


function goToNextQuiz () {

  quizNo = quizNo + 1;

  if ( quizNo === quizLength ) {
    const myEvent = new Event("quizDone");
    document.dispatchEvent(myEvent);
    return;
  };

  /* time = 10; */
  
  renderQuiz();
  startTimer();

};

buttonSection.addEventListener( "click", (e) => {
  if (!e.target.classList.contains("option")) return;

  const answerNo = quizezz[quizNo].correctAnswer;
  const answer = quizezz[quizNo].options[answerNo];

  if ( e.target.textContent === answer ) {
    correctAns++;
    console.log("Correct Answer!!");
    soundManager.feedback.correct.play();
  } else {
    console.log("Sorry Wrong Answer");
    soundManager.feedback.incorrect.play();
  }
  
 /*  clearInterval(intervalID);
  intervalID = null; */
  
  setTimeout( ()=> {
    goToNextQuiz();
  }, 500);
});

document.addEventListener( "DOMContentLoaded", () => {
    const pauseButton = document.querySelector(".pause-button");
    const screen = document.querySelector(".pause-screen");

    screen.setAttribute("class", "screen");
    screen.classList.add("hidden");

    screen.innerHTML = `
      <section class="pause-screen">
        <div class="pause-screen-content">
          <div class="win item">
            <span class="main-info score"></span>
            <span class="sub-info">
              Score
            </span>
          </div>

          <div class="time item">
            <span class="main-info pauseTime"></span>
            <span class="sub-info">
              Time
            </span>
          </div>

          <div class="quiz-numbers item">
            <span class="main-info thQuiz"></span>
            <span class="sub-info">
              Quiz No.
            </span>
          </div>
        </div>

        <div class="pause-slider-container">
          <input type="range" min="0" max="10" step="0.1" class="pause-volume-slider">
          <span class="pause-volume-number"></span>
        </div>

        <div class="pause-nav">
          <button class="pause-nav-btn restart-btn">
            <img src="restart icon.png" alt="Restart button icon" class="restart-btn">
          </button>

          <button class="pause-nav-btn">
            <img src="resume icon.png" alt="Resume button icon" class="resume-btn">
          </button>

          <button class="pause-nav-btn">
            <img src="quit icon.png" alt="Quit button icon" class="quit-btn">
          </button>
        </div>
      </section>
    `
  
    /*const score = document.querySelector(".score");
    const playTime = document.querySelector(".play-time"); */

    const resumeButton = document.querySelector(".resume-btn");
    const restartB = document.querySelector(".restart-btn");
    const quitB = document.querySelector(".quit-btn");

    restartB.addEventListener( "click", (e) => {
      soundManager.ui.navigate.play();
      restartQuiz();
    });

    quitB.addEventListener( "click", (e) => {
      soundManager.ui.navigate.play();
      quitQuiz();
    });

    const pauseScore = document.querySelector(".score");
    const pauseTime = document.querySelector(".pauseTime");
    const pauseQuiz = document.querySelector(".thQuiz");
    const pauseOverlay = document.querySelector(".pause-overlay");
    
    let pausedAt;
    pauseButton.addEventListener( "click", (e) => {
          pausedAt = performance.now() - zero;
          paused = true;
          console.log(pausedAt);
          cancelAnimationFrame(reqId);
          
          pauseOverlay.classList.add("overlay");

          pauseScore.textContent = `${correctAns}/10`;
          pauseTime.textContent = `${timeConvert(gameTimer)}`;
          pauseQuiz.textContent = `${quizNo + 1}`
          soundManager.ui.click.play();
          setTimeout( ()=> {
            screen.classList.remove("hidden");
          }, 400);   
        });

    resumeButton.addEventListener( "click", (e) => {
      
      pauseOverlay.classList.remove("overlay");
      zero = performance.now() - pausedAt;
      paused = false;
      reqId = requestAnimationFrame((t) => timerControl(t));
      soundManager.ui.click.play();   
      setTimeout( ()=> {
        screen.classList.add("hidden");
      }, 400);
      
      startGame();
      });

    const pauseSlider = document.querySelector(".pause-screen");
      const pauseVolumeNumber = document.querySelector(".pause-volume-number");
      const quizPauseSlider = document.querySelector(".pause-volume-slider");

      let trueVolume = parseFloat(localStorage.getItem("trueVolume")) || 0.5;
      
      if (localStorage.getItem("isMuted") === "true") {
        quizPauseSlider.value = 0;
        pauseVolumeNumber.textContent = `${Math.floor(0)}%`;
      } else {
        quizPauseSlider.value = trueVolume * 10;
        pauseVolumeNumber.textContent = `${Math.floor(trueVolume * 100)}%`;
      }

      pauseSlider.addEventListener( "input", (e)=> {
        trueVolume = (e.target.value) / 10;
        localStorage.setItem("trueVolume", trueVolume)
        pauseVolumeNumber.textContent = `${Math.floor(trueVolume * 100)}%`;
        updateAllVolumes(trueVolume);
    })
});

/* const volumeButton = document.querySelector(".btn-2");
const volumeDisplay = document.querySelector(".volume-settings");
        
volumeDisplay.innerHTML = volumeControl.display.displayVolume();
volumeDisplay.classList.add("hidden");

volumeButton.addEventListener( "click", (e) => {
  soundManager.ui.click.play();
  displayVolumeControl(volumeButton, volumeDisplay);
}); */

 const quizGameBgm = soundManager.backGroundMusic.quiz; 

document.addEventListener("DOMContentLoaded", (e) => {
            
  quizGameBgm.volume(0);
  quizGameBgm.fade(0, 0.05, 1000)
  quizGameBgm.play();
});

/* const volumeSlider = document.querySelector(".volume-slider"); */

/* volumeSlider.addEventListener("input", (e) => {
            
  const sliderValue = e.target.value;
  Howler.volume(sliderValue / 10);
}); */

document.addEventListener( "quizDone", (e) => {
  console.log("Yeyy Quizezz Done!!!");

  localStorage.setItem("correctAnswers", correctAns);
  localStorage.setItem("gameTime", gameTimer);

 /*  clearInterval(intervalID);
  clearInterval(gameIntervalId);

  intervalID = null;
  gameIntervalId = null; */

  setTimeout( ()=> {
    quizGameBgm.volume(0.05);
    quizGameBgm.fade(0.05, 0, 1500);
    window.location.href= "finish quiz page.html";

  }, 2000);

});










