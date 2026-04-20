const soundManager = {
    backGroundMusic: {
        menu: new Howl ({
            src: ["audio/background/cyberwave-orchestra-fun-game-upbeat-happy-video-game-music-249646.mp3"],
            loop: true
        }),

        quiz: new Howl ({
            src: ["audio/background/mixkit-hip-hop-02-738.mp3"],
            loop: true
        }),

        gameEnd: {
            excellent: new Howl({
                src: ["audio/background/mixkit-small-group-cheer-and-applause-518.wav"],
            }),
            notBad: new Howl({
                src: ["audio/background/mixkit-conference-audience-clapping-strongly-476.wav"],
            }),
            keepTrying: new Howl({
                src: ["audio/background/mixkit-one-man-clapping-482.wav"],
            })
        }   

    },

    ui: {
        click: new Howl ({
            src: ["audio/ui/matthewvakaliuk73627-mouse-click-290204.mp3"],
        }),

        navigate: new Howl ({
            src: ["audio/ui/freesound_community-click-36683.mp3"],
        }),

        countdown: new Howl ({
            src: ["audio/ui/u_edtmwfwu7c-beep-329314.mp3"],
        }),

        go: new Howl ({
            src: ["audio/ui/mixkit-digital-quick-tone-2866.wav"],
        })
    },
        
    feedback: {
        correct: new Howl ({
            src: ["audio/filter/mixkit-game-success-alert-2039.wav"],
        }),

        incorrect: new Howl ({
            src: ["audio/filter/mixkit-system-beep-buzzer-fail-2964.wav"],
        })
    }
    
    
}

export {soundManager}; 