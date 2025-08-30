// Bedtime Wellness App JavaScript

// Data arrays
const quotes = [
    "Sleep is the golden chain that ties health and our bodies together. - Thomas Dekker",
    "Each night, when I go to sleep, I die. And the next morning, when I wake up, I'm reborn. - Mahatma Gandhi",
    "The best bridge between despair and hope is a good night's sleep. - E. Joseph Cossman", 
    "A well spent day brings happy sleep. - Leonardo da Vinci",
    "There is more refreshment and stimulation in a nap, even of the briefest, than in all the alcohol ever distilled. - Edward Lucas",
    "Sleep is the cousin of death, but more importantly, it's the sibling of peace. - Unknown",
    "To achieve the impossible dream, try going to sleep. - Joan Klempner",
    "Sleep is an investment in the energy you need to be effective tomorrow. - Tom Roth",
    "The night is the hardest time to be alive and 4am knows all my secrets. - Poppy Z. Brite"
];

const journalPrompts = [
    "What emotion did I experience most intensely today, and where did I feel it in my body?",
    "If today was a color, what would it be and why?",
    "What did I learn about myself today that I didn't know yesterday?",
    "What moment today made me feel most like 'me'?",
    "What would I want to tell my younger self about today's experiences?",
    "What pattern in my thinking did I notice today?",
    "What did I do today that required courage, even if it was small?",
    "How did I show kindness to myself today?",
    "What question is my heart asking me right now?",
    "What would I do differently if I lived today again?",
    "What energy am I carrying from today that I want to release?",
    "What did I notice about the world around me today that I usually miss?",
    "If I could send one message to someone I care about right now, what would it be?",
    "What part of today do I want to remember forever?",
    "What limiting belief am I ready to let go of tonight?",
    "What new perspective did I gain today?",
    "How did I step outside my comfort zone today?",
    "What would happen if I trusted myself more tomorrow?",
    "What did today teach me about what truly matters to me?",
    "What story am I telling myself about today, and is it helping or hurting me?"
];

const wellnessFacts = [
    "Your brain produces a waste-clearing system during sleep called the glymphatic system, which removes toxins that build up while you're awake.",
    "The ideal bedroom temperature for sleep is between 60-67°F (15-19°C) because your body naturally cools down as you prepare to sleep.",
    "Blue light from screens can suppress melatonin production for up to 3 hours, which is why it's recommended to avoid screens before bed.",
    "During REM sleep, your brain consolidates memories and processes emotions, making dreams an important part of mental health.",
    "The 4-7-8 breathing technique activates your parasympathetic nervous system, naturally preparing your body for rest.",
    "Progressive muscle relaxation can reduce cortisol levels by up to 25%, significantly improving sleep quality.",
    "Writing down worries before bed can reduce the time it takes to fall asleep by clearing mental clutter.",
    "Your circadian rhythm is influenced by light exposure, so dimming lights 1-2 hours before bed helps signal sleep time.",
    "Lavender scent can slow down heart rate and lower blood pressure, creating optimal conditions for sleep.",
    "The body's natural sleep hormone, melatonin, typically starts rising around 9 PM in preparation for sleep.",
    "Cognitive shuffling works by engaging the same random thought patterns your brain naturally uses when falling asleep.",
    "Deep breathing exercises can lower your heart rate by 10-20% within just 2 minutes of practice."
];

const mindClearingTechniques = [
    {
        name: "4-7-8 Breathing",
        description: "A powerful breathing pattern that naturally calms the nervous system",
        steps: [
            "Inhale through your nose for 4 counts",
            "Hold your breath for 7 counts", 
            "Exhale through your mouth for 8 counts",
            "Repeat 3-4 cycles"
        ]
    },
    {
        name: "Progressive Muscle Relaxation",
        description: "Systematically tense and release muscle groups to release physical tension",
        steps: [
            "Start with your toes, tense for 5 seconds then release",
            "Move to your calves, tense and release",
            "Continue up through thighs, abdomen, hands, arms, shoulders",
            "Finish with face muscles, then feel your whole body relaxed"
        ]
    },
    {
        name: "Cognitive Shuffling",
        description: "Distract your busy mind with random, non-stimulating thoughts",
        steps: [
            "Choose a simple, neutral word (like 'bedtime')",
            "For each letter, think of random objects starting with that letter",
            "Don't try to connect the objects, keep them random",
            "Let your mind drift naturally as thoughts become scattered"
        ]
    },
    {
        name: "Body Scan Meditation", 
        description: "Bring awareness to each part of your body to release tension",
        steps: [
            "Start by noticing your toes and feet",
            "Slowly move attention up through legs, torso, arms",
            "Notice any sensations without judgment",
            "End by feeling your whole body relaxed and heavy"
        ]
    }
];

const bedtimeRoutine = [
    "Dim the lights throughout the house",
    "Put electronic devices away or on do-not-disturb mode", 
    "Brew a cup of herbal tea (chamomile, lavender, or passionflower)",
    "Write in your evening journal",
    "Practice gentle stretching or yoga",
    "Read a calming book for 10-15 minutes",
    "Do a brief meditation or breathing exercise",
    "Set out clothes and prepare for tomorrow",
    "Ensure bedroom is cool, dark, and quiet",
    "Practice gratitude or positive affirmations"
];

// Global variables
let breathingTimer = null;
let breathingActive = false;

// Current indices to track what's been shown
let currentQuoteIndex = 0;
let currentPromptIndex = 0;
let currentFactIndex = 0;

// Initialize when page loads
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

function initializeApp() {
    setCurrentDate();
    displayRandomQuote();
    displayRandomPrompt();
    displayRandomWellnessFact();
    updateTechniqueContent(0);
    initializeBedtimeRoutine();
    setupEventListeners();
}

function setCurrentDate() {
    const dateElement = document.getElementById('current-date');
    const now = new Date();
    const options = { 
        weekday: 'long', 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric' 
    };
    dateElement.textContent = now.toLocaleDateString('en-US', options);
}

function setupEventListeners() {
    // Quote button
    document.getElementById('new-quote-btn').onclick = function() {
        displayRandomQuote();
    };
    
    // Prompt button
    document.getElementById('new-prompt-btn').onclick = function() {
        displayRandomPrompt();
    };
    
    // Tip button
    document.getElementById('new-tip-btn').onclick = function() {
        displayRandomWellnessFact();
    };
    
    // Technique selector
    document.getElementById('technique-select').onchange = function(e) {
        updateTechniqueContent(parseInt(e.target.value));
    };
    
    // Breathing buttons
    document.getElementById('start-breathing').onclick = function() {
        startBreathingExercise();
    };
    
    document.getElementById('stop-breathing').onclick = function() {
        stopBreathingExercise();
    };
}

function getRandomIndex(arrayLength, currentIndex) {
    let newIndex;
    do {
        newIndex = Math.floor(Math.random() * arrayLength);
    } while (newIndex === currentIndex && arrayLength > 1);
    return newIndex;
}

function displayRandomQuote() {
    currentQuoteIndex = getRandomIndex(quotes.length, currentQuoteIndex);
    document.getElementById('calming-quote').textContent = quotes[currentQuoteIndex];
}

function displayRandomPrompt() {
    currentPromptIndex = getRandomIndex(journalPrompts.length, currentPromptIndex);
    document.getElementById('journal-prompt').textContent = journalPrompts[currentPromptIndex];
}

function displayRandomWellnessFact() {
    currentFactIndex = getRandomIndex(wellnessFacts.length, currentFactIndex);
    document.getElementById('wellness-fact').textContent = wellnessFacts[currentFactIndex];
}

function updateTechniqueContent(index) {
    const technique = mindClearingTechniques[index];
    
    document.getElementById('technique-name').textContent = technique.name;
    document.getElementById('technique-description').textContent = technique.description;
    
    const stepsList = document.querySelector('#technique-steps ol');
    stepsList.innerHTML = '';
    
    technique.steps.forEach(step => {
        const li = document.createElement('li');
        li.textContent = step;
        stepsList.appendChild(li);
    });
    
    // Show breathing timer only for 4-7-8 breathing
    const breathingTimer = document.getElementById('breathing-timer');
    if (index === 0) {
        breathingTimer.style.display = 'block';
    } else {
        breathingTimer.style.display = 'none';
        stopBreathingExercise();
    }
}

function startBreathingExercise() {
    if (breathingActive) return;
    
    breathingActive = true;
    document.getElementById('start-breathing').style.display = 'none';
    document.getElementById('stop-breathing').style.display = 'inline-block';
    
    const timerCircle = document.querySelector('.timer-circle');
    const timerText = document.getElementById('timer-text');
    const timerCount = document.getElementById('timer-count');
    
    let phase = 'inhale';
    let count = 4;
    let cycle = 0;
    
    function updateTimer() {
        if (!breathingActive) return;
        
        if (phase === 'inhale') {
            timerText.textContent = 'Breathe In';
            timerCircle.className = 'timer-circle breathing-in';
            count = 4;
        } else if (phase === 'hold') {
            timerText.textContent = 'Hold';
            timerCircle.className = 'timer-circle';
            count = 7;
        } else if (phase === 'exhale') {
            timerText.textContent = 'Breathe Out';
            timerCircle.className = 'timer-circle breathing-out';
            count = 8;
        }
        
        timerCount.textContent = count;
        
        const interval = setInterval(() => {
            if (!breathingActive) {
                clearInterval(interval);
                return;
            }
            
            count--;
            timerCount.textContent = count;
            
            if (count <= 0) {
                clearInterval(interval);
                
                if (phase === 'inhale') {
                    phase = 'hold';
                    setTimeout(updateTimer, 100);
                } else if (phase === 'hold') {
                    phase = 'exhale';
                    setTimeout(updateTimer, 100);
                } else if (phase === 'exhale') {
                    cycle++;
                    if (cycle < 4) {
                        phase = 'inhale';
                        setTimeout(updateTimer, 1000);
                    } else {
                        // Exercise complete
                        timerText.textContent = 'Complete!';
                        timerCount.textContent = '✓';
                        timerCircle.className = 'timer-circle';
                        setTimeout(() => {
                            stopBreathingExercise();
                        }, 3000);
                    }
                }
            }
        }, 1000);
    }
    
    updateTimer();
}

function stopBreathingExercise() {
    breathingActive = false;
    
    document.getElementById('start-breathing').style.display = 'inline-block';
    document.getElementById('stop-breathing').style.display = 'none';
    
    const timerCircle = document.querySelector('.timer-circle');
    const timerText = document.getElementById('timer-text');
    const timerCount = document.getElementById('timer-count');
    
    timerText.textContent = 'Breathe In';
    timerCount.textContent = '4';
    timerCircle.className = 'timer-circle';
}

function initializeBedtimeRoutine() {
    const checklistContainer = document.getElementById('routine-checklist');
    const totalCount = document.getElementById('total-count');
    
    totalCount.textContent = bedtimeRoutine.length;
    
    bedtimeRoutine.forEach((item, index) => {
        const routineItem = document.createElement('div');
        routineItem.className = 'routine-item';
        
        const checkbox = document.createElement('input');
        checkbox.type = 'checkbox';
        checkbox.className = 'routine-checkbox';
        checkbox.id = `routine-${index}`;
        checkbox.onchange = updateRoutineProgress;
        
        const label = document.createElement('label');
        label.htmlFor = `routine-${index}`;
        label.className = 'routine-text';
        label.textContent = item;
        
        routineItem.appendChild(checkbox);
        routineItem.appendChild(label);
        checklistContainer.appendChild(routineItem);
    });
}

function updateRoutineProgress() {
    const checkboxes = document.querySelectorAll('.routine-checkbox');
    const completedCount = document.getElementById('completed-count');
    const progressFill = document.getElementById('progress-fill');
    
    let completed = 0;
    checkboxes.forEach((checkbox) => {
        const routineItem = checkbox.parentElement;
        if (checkbox.checked) {
            completed++;
            routineItem.classList.add('completed');
        } else {
            routineItem.classList.remove('completed');
        }
    });
    
    completedCount.textContent = completed;
    const percentage = (completed / bedtimeRoutine.length) * 100;
    progressFill.style.width = `${percentage}%`;
}