import {soundManager} from "./sound.js";

const volumeControl = {
    display: {
        displayVolume() {
        const display = `
            <div class="bg-sound volume">
                <input type="range" min="0" max="10" step="0.1" class="volume-slider">
                <span class="volume-number"></span>
            </div>
        `;
        return display;
        }
    },

    control: {
        displayVolumeControl(volumeD) {

            if (volumeD.classList.contains("hidden")) {
                setTimeout( () => {
                    volumeD.classList.remove("hidden");
                }, 300)
                        
            } else if (!volumeD.classList.contains("hidden")) {
                setTimeout( () => {
                    volumeD.classList.add("hidden");
                }, 300)
            }
        }
    },

    position: {
        sliderPosition(toggle, container) {
            const toggleRect = toggle.getBoundingClientRect();
        
            const spaceTop = toggleRect.top;
            const spaceBottom = window.innerHeight - toggleRect.bottom;
            const spaceRight = window.innerWidth - toggleRect.right;
            const spaceLeft = toggleRect.left;

            container.style.left = "";
            container.style.right = "";
            container.style.top = "";
            container.style.bottom = "";

            if (spaceRight > 150) {
                container.style.left = toggleRect.right + "px";
                container.style.top = toggleRect.top + "px";
            } else if (spaceLeft > 150) {
                container.style.right = window.innerWidth - toggleRect.left + "px";
                container.style.top = toggleRect.top + "px";
            } else if (spaceBottom > 150) {
                container.style.left = toggleRect.left + "px";
                container.style.top = toggleRect.bottom + "px";
            } else {
                container.style.left = toggleRect.left + "px";
                container.style.top = toggleRect.top - 150 + "px"; 
            }
        }
    }
  
};

function updateAllVolumes(volume) {
    
    soundManager.backGroundMusic.menu.volume(volume);
    soundManager.backGroundMusic.quiz.volume(volume);

    soundManager.ui.click.volume(volume);
    soundManager.ui.navigate.volume(volume);
    soundManager.ui.countdown.volume(volume);
    soundManager.ui.go.volume(volume);

    soundManager.feedback.correct.volume(volume);
    soundManager.feedback.incorrect.volume(volume);
}

// volumeControl.js
function initVolumeControl({ volumeButtonSelector, volumeToggleSelector, muteButtonSelector, volumeDisplaySelector, volumeSliderSelector, volumeNumberSelector }) {
    
    const volumeButton = document.querySelector(volumeButtonSelector);
    const volumeToggle = document.querySelector(volumeToggleSelector);
    const muteVolumeButton = document.querySelector(muteButtonSelector);
    const volumeDisplay = document.querySelector(volumeDisplaySelector);
    /* const volumeSlider = document.querySelector(volumeSliderSelector); */
    /* const volumeNumber = document.querySelector(volumeNumberSelector);
 */
    // Get initial state
    let isMuted = localStorage.getItem("isMuted") === "true";
    let trueVolume = parseFloat(localStorage.getItem("trueVolume")) || 0.5;

    // Initialize display
    volumeDisplay.innerHTML = volumeControl.display.displayVolume();
    volumeDisplay.classList.add("hidden");
    
    const volumeSlider = volumeDisplay.querySelector(".volume-slider")
    volumeSlider.value = trueVolume * 10;
    
    const volumeNumber = document.querySelector(volumeNumberSelector);
    volumeNumber.textContent = Math.floor(trueVolume * 100);
    volumeNumber.textContent = `${Math.floor(trueVolume * 100)}%`;

    // Event listeners
    volumeButton.addEventListener("click", () => {
        soundManager.ui.click.play();

        if (isMuted) {
            volumeSlider.value = trueVolume * 10;
            isMuted = false;
            localStorage.setItem("isMuted", isMuted);
            updateAllVolumes(trueVolume);
            volumeToggle.classList.remove("muted");
            return;
        }

        volumeControl.control.displayVolumeControl(volumeDisplay);
        updateAllVolumes(trueVolume);
        volumeControl.position.sliderPosition(volumeToggle, volumeDisplay);
    });

    muteVolumeButton.addEventListener("click", () => {
        soundManager.ui.click.play();
        isMuted = !isMuted;
        localStorage.setItem("isMuted", isMuted);

        volumeDisplay.classList.add("hidden");

        /* setTimeout(() => {
            volumeToggle.classList.add("muted");
            updateAllVolumes(isMuted ? 0 : trueVolume);
        }, 300); */

        if (isMuted) {
            volumeToggle.classList.add("muted");
            updateAllVolumes(0)
        } else {
            volumeToggle.classList.remove("muted");
            updateAllVolumes(trueVolume);
        }
    });

    if (localStorage.getItem("isMuted") === "true") {
        setTimeout(() => {
            volumeToggle.classList.add("muted");
            updateAllVolumes(isMuted ? 0 : trueVolume);
        }, 300);
        return;
    }

    /* console.log(localStorage.getItem("isMuted") === "false") */

    volumeSlider.addEventListener("input", (e) => {
        trueVolume = e.target.value / 10;
        volumeNumber.textContent = `${Math.floor(trueVolume * 100)}%`;
        localStorage.setItem("trueVolume", trueVolume);
        updateAllVolumes(trueVolume);
    });

    // Play welcome music
    document.addEventListener("DOMContentLoaded", () => {
        const welcomePageBgm = soundManager.backGroundMusic.menu;
        welcomePageBgm.play();
        welcomePageBgm.volume(0);
        welcomePageBgm.fade(0, trueVolume, 1000);
    });
}

function timeConvert(seconds) {
    const mins = Math.floor( seconds / 60 );
    const secs = seconds % 60;

    return `${mins}:${secs}`;
};

function quitQuiz() {
    setTimeout(
        () => {
          window.location.href = "topic page.html"
        }, 1000
    )
};

function restartQuiz() {
    setTimeout(
        () => {
            window.location.href = "quiz page.html"
        }, 1000
    )

    return console.log("Clicked")
};



export {timeConvert, restartQuiz, quitQuiz, volumeControl, initVolumeControl, updateAllVolumes};

