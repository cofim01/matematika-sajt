// Linkovi za dugmiće
document.addEventListener('DOMContentLoaded', function() {
    // Dugmići sa linkovima
    let dugme1 = document.getElementById("dugme-memo");
    if (dugme1) {
        dugme1.onclick = function () {
            window.open("https://www.youtube.com/watch?v=mzCEJVtED0U");
        };
    }

    let dugme2 = document.getElementById("dugme-citanje");
    if (dugme2) {
        dugme2.onclick = function () {
            window.open("https://www.youtube.com/watch?v=ZwEquW_Yij0");
        };
    }

    let dugme3 = document.getElementById("dugme-mape");
    if (dugme3) {
        dugme3.onclick = function () {
            window.open("https://app.mindmup.com/map/new/1668125052851");
        };
    }

    // Pomodoro timer
    var minutes = 25;
    var seconds = 0;
    var isPaused = false;
    var isRunning = false;
    var timerId = null;

    // Elementi
    var timeDisplay = document.getElementById("time");
    var startBtn = document.getElementById("start");
    var stopBtn = document.getElementById("stop");
    var resumeBtn = document.getElementById("resume");
    var resetBtn = document.getElementById("reset");

    // Funkcija za ažuriranje prikaza
    function updateDisplay() {
        var displayMinutes = minutes < 10 ? "0" + minutes : minutes;
        var displaySeconds = seconds < 10 ? "0" + seconds : seconds;
        if (timeDisplay) {
            timeDisplay.textContent = displayMinutes + ":" + displaySeconds;
        }
    }

    // Timer funkcija
    function runTimer() {
        if (!isPaused) {
            if (seconds === 0) {
                if (minutes === 0) {
                    // Timer je završen
                    clearInterval(timerId);
                    isRunning = false;
                    alert("Vreme je isteklo! Vreme za pauzu!");
                    resetTimer();
                    return;
                }
                minutes--;
                seconds = 59;
            } else {
                seconds--;
            }
            updateDisplay();
        }
    }

    // Start timer
    if (startBtn) {
        startBtn.onclick = function() {
            if (!isRunning) {
                isRunning = true;
                isPaused = false;
                timerId = setInterval(runTimer, 1000);
                startBtn.style.display = "none";
                stopBtn.style.display = "inline-block";
                // Promeni boju na zelenu
                var timerDisplay = document.querySelector('.timer-display');
                if (timerDisplay) {
                    timerDisplay.style.background = '#10b981';
                }
            }
        };
    }

    // Stop/Pause timer
    if (stopBtn) {
        stopBtn.onclick = function() {
            isPaused = true;
            stopBtn.style.display = "none";
            resumeBtn.style.display = "inline-block";
            // Promeni boju na crvenu
            var timerDisplay = document.querySelector('.timer-display');
            if (timerDisplay) {
                timerDisplay.style.background = '#ef4444';
            }
        };
    }

    // Resume timer
    if (resumeBtn) {
        resumeBtn.onclick = function() {
            isPaused = false;
            resumeBtn.style.display = "none";
            stopBtn.style.display = "inline-block";
            // Vrati na zelenu
            var timerDisplay = document.querySelector('.timer-display');
            if (timerDisplay) {
                timerDisplay.style.background = '#10b981';
            }
        };
    }

    // Reset timer
    if (resetBtn) {
        resetBtn.onclick = function() {
            resetTimer();
        };
    }

    function resetTimer() {
        clearInterval(timerId);
        minutes = 25;
        seconds = 0;
        isPaused = false;
        isRunning = false;
        updateDisplay();
        
        if (startBtn) startBtn.style.display = "inline-block";
        if (stopBtn) stopBtn.style.display = "none";
        if (resumeBtn) resumeBtn.style.display = "none";
        
        // Vrati originalnu boju
        var timerDisplay = document.querySelector('.timer-display');
        if (timerDisplay) {
            timerDisplay.style.background = '';
        }
    }

    // Inicijalni prikaz
    updateDisplay();
});