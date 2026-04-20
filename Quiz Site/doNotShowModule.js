if (localStorage.getItem("doNotShowAgain") === null) {
    localStorage.setItem("doNotShowAgain", "false");
}

function localStorageCheck() {
    
    if (localStorage.getItem("doNotShowAgain") === "false") {
        localStorage.setItem("doNotShowAgain", "true");
    } else {
        localStorage.setItem("doNotShowAgain", "false");
    }
};

function IconSetter() {
    if ( localStorage.getItem("doNotShowAgain") === "true") {
        return "check-box.png";
    } else {
        return "empty-check-box.png";
    }
}

export {localStorageCheck, IconSetter};
