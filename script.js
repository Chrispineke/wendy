const recognition = new (window.SpeechRecognition || window.webkitSpeechRecognition)();
recognition.continuous = true;
recognition.lang = 'en-US';

let active = false;

function toggleChrisAi() {
    if (!active) {
        recognition.start();
        active = true;
        document.getElementById('orb-trigger').classList.add('listening');
        speak("Chris A I voice link established. Ready for command.");
    }
}

recognition.onresult = (event) => {
    const transcript = event.results[event.results.length - 1][0].transcript.toLowerCase();
    document.getElementById('transcript-box').innerText = `Input: "${transcript}"`;
    processCommand(transcript);
};

function processCommand(cmd) {
    const output = document.getElementById('ai-output');

    if (cmd.includes("time")) {
        const time = new Date().toLocaleTimeString();
        output.innerText = `The time is ${time}`;
        speak(`It is currently ${time}`);
    } 
    else if (cmd.includes("status")) {
        output.innerText = "All systems operational.";
        speak("System check complete. All neural pathways are stable.");
    }
    else if (cmd.includes("who are you")) {
        output.innerText = "I am ChrisAi.";
        speak("I am Chris A I, your advanced neural assistant.");
    }
    else {
        output.innerText = "Command processed: " + cmd;
    }
}

function speak(text) {
    const synth = window.speechSynthesis;
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.pitch = 0.9; // Modern AI depth
    utterance.rate = 1.1;
    synth.speak(utterance);
}

function changeColor(hex) {
    document.documentElement.style.setProperty('--glow', hex);
}

// Update clock in corner
setInterval(() => {
    document.getElementById('time-tag').innerText = new Date().toLocaleTimeString();
}, 1000);