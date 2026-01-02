// Sequences of Transformations
// Mapping Figures Using Multiple Transformations
// Standard: MA.912.GR.2.3

// State management
let currentPhase = 1;
let exercisesCompleted = 0;
let independentScore = 0;
let independentAnswered = 0;
const totalIndependent = 10;

// Correct answers for independent practice
// Answer key:
// 1: 'translation' - Slides a figure
// 2: 'reflection' - Flips over a line
// 3: 'yes' - Rigid transformations preserve size
// 4: 'congruent' - Reflection + rotation = congruent
// 5: 'dilation' - Changes size
// 6: '3' - Equilateral triangle has 3 lines of symmetry
// 7: 'similar' - Dilation creates similar figures
// 8: 'itself' - 360° rotation maps to itself
// 9: 'dilation' - NOT a rigid transformation
// 10: 'translation' - Two reflections over parallel lines = translation
const independentAnswers = {
    1: 'translation',
    2: 'reflection',
    3: 'yes',
    4: 'congruent',
    5: 'dilation',
    6: '3',
    7: 'similar',
    8: 'itself',
    9: 'dilation',
    10: 'translation'
};

// Problem descriptions for print results
const problemDescriptions = {
    1: "Which transformation slides a figure?",
    2: "Which transformation flips over a line?",
    3: "Do rigid transformations preserve size?",
    4: "Reflection + rotation produces what?",
    5: "Which transformation changes size?",
    6: "Lines of symmetry in equilateral triangle?",
    7: "Dilation creates what type of figures?",
    8: "360° rotation maps figure to?",
    9: "Which is NOT a rigid transformation?",
    10: "Two reflections over parallel lines equals?"
};

// Answer labels for printing
const answerLabels = {
    1: { translation: 'Translation', rotation: 'Rotation', reflection: 'Reflection' },
    2: { translation: 'Translation', reflection: 'Reflection', dilation: 'Dilation' },
    3: { yes: 'Yes', no: 'No' },
    4: { congruent: 'Congruent figure', similar: 'Similar figure' },
    5: { rotation: 'Rotation', dilation: 'Dilation' },
    6: { '1': '1', '3': '3', '6': '6' },
    7: { congruent: 'Congruent', similar: 'Similar' },
    8: { itself: 'Itself', new: 'A new position' },
    9: { translation: 'Translation', dilation: 'Dilation' },
    10: { translation: 'Translation', rotation: 'Rotation' }
};

// Track student answers for printing
let studentAnswers = {};

// Track which independent problems have been answered
let answeredProblems = {};

// Initialize
document.addEventListener('DOMContentLoaded', function() {
    updateProgress();
});

// Navigation functions
function nextPhase() {
    if (currentPhase < 5) {
        document.getElementById(`phase${currentPhase}`).classList.remove('active');
        document.querySelector(`.phase-dot[data-phase="${currentPhase}"]`).classList.remove('active');
        document.querySelector(`.phase-dot[data-phase="${currentPhase}"]`).classList.add('completed');

        currentPhase++;

        document.getElementById(`phase${currentPhase}`).classList.add('active');
        document.querySelector(`.phase-dot[data-phase="${currentPhase}"]`).classList.add('active');

        updateProgress();
        window.scrollTo({ top: 0, behavior: 'smooth' });

        // Update final scores when entering phase 5
        if (currentPhase === 5) {
            updateFinalScores();
        }
    }
}

function prevPhase() {
    if (currentPhase > 1) {
        document.getElementById(`phase${currentPhase}`).classList.remove('active');
        document.querySelector(`.phase-dot[data-phase="${currentPhase}"]`).classList.remove('active');

        currentPhase--;

        document.getElementById(`phase${currentPhase}`).classList.add('active');
        document.querySelector(`.phase-dot[data-phase="${currentPhase}"]`).classList.add('active');

        updateProgress();
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }
}

function updateProgress() {
    const progress = ((currentPhase - 1) / 4) * 100;
    document.getElementById('progressFill').style.width = `${progress}%`;
    document.getElementById('progressText').textContent = `${Math.round(progress)}%`;
}

// ========== Exercise 1: Mapping to Congruent Figure ==========
function checkStep1Ex1(answer) {
    const result = document.getElementById('ex1-result1');
    const step1 = document.getElementById('ex1-step1');
    const step2 = document.getElementById('ex1-step2');

    step1.querySelectorAll('.choice-btn').forEach(btn => btn.disabled = true);

    if (answer === 'no') {
        result.textContent = 'Correct!';
        result.className = 'result-badge correct';
        step1.classList.add('completed');
        step1.classList.remove('active');
        step2.classList.remove('hidden');
        step2.classList.add('visible', 'active');
    } else {
        result.textContent = 'Translation only moves the figure - size stays the same!';
        result.className = 'result-badge incorrect';
        step1.querySelectorAll('.choice-btn').forEach(btn => btn.disabled = false);
    }
}

function checkStep2Ex1(answer) {
    const result = document.getElementById('ex1-result2');
    const step2 = document.getElementById('ex1-step2');
    const step3 = document.getElementById('ex1-step3');

    step2.querySelectorAll('.choice-btn').forEach(btn => btn.disabled = true);

    if (answer === 'congruent') {
        result.textContent = 'Correct!';
        result.className = 'result-badge correct';
        step2.classList.add('completed');
        step2.classList.remove('active');
        step3.classList.remove('hidden');
        step3.classList.add('visible', 'active');
    } else {
        result.textContent = 'Rigid transformations preserve both size AND shape!';
        result.className = 'result-badge incorrect';
        step2.querySelectorAll('.choice-btn').forEach(btn => btn.disabled = false);
    }
}

// ========== Exercise 2: Sequence with Reflection ==========
function checkStep1Ex2(answer) {
    const result = document.getElementById('ex2-result1');
    const step1 = document.getElementById('ex2-step1');
    const step2 = document.getElementById('ex2-step2');

    step1.querySelectorAll('.choice-btn').forEach(btn => btn.disabled = true);

    if (answer === 'yes') {
        result.textContent = 'Correct!';
        result.className = 'result-badge correct';
        step1.classList.add('completed');
        step1.classList.remove('active');
        step2.classList.remove('hidden');
        step2.classList.add('visible', 'active');
    } else {
        result.textContent = 'Reflection is rigid - it preserves size and shape!';
        result.className = 'result-badge incorrect';
        step1.querySelectorAll('.choice-btn').forEach(btn => btn.disabled = false);
    }
}

function checkStep2Ex2(answer) {
    const result = document.getElementById('ex2-result2');
    const step2 = document.getElementById('ex2-step2');
    const step3 = document.getElementById('ex2-step3');

    step2.querySelectorAll('.choice-btn').forEach(btn => btn.disabled = true);

    if (answer === 'yes') {
        result.textContent = 'Correct!';
        result.className = 'result-badge correct';
        step2.classList.add('completed');
        step2.classList.remove('active');
        step3.classList.remove('hidden');
        step3.classList.add('visible', 'active');
    } else {
        result.textContent = 'Any sequence of rigid transformations = congruent!';
        result.className = 'result-badge incorrect';
        step2.querySelectorAll('.choice-btn').forEach(btn => btn.disabled = false);
    }
}

// ========== Exercise 3: Mapping onto Itself (Symmetry) ==========
function checkStep1Ex3(answer) {
    const result = document.getElementById('ex3-result1');
    const step1 = document.getElementById('ex3-step1');
    const step2 = document.getElementById('ex3-step2');

    step1.querySelectorAll('.choice-btn').forEach(btn => btn.disabled = true);

    if (answer === 'itself') {
        result.textContent = 'Correct!';
        result.className = 'result-badge correct';
        step1.classList.add('completed');
        step1.classList.remove('active');
        step2.classList.remove('hidden');
        step2.classList.add('visible', 'active');
    } else {
        result.textContent = 'That\'s what symmetry means - it maps onto itself!';
        result.className = 'result-badge incorrect';
        step1.querySelectorAll('.choice-btn').forEach(btn => btn.disabled = false);
    }
}

function checkStep2Ex3(answer) {
    const result = document.getElementById('ex3-result2');
    const step2 = document.getElementById('ex3-step2');
    const step3 = document.getElementById('ex3-step3');

    step2.querySelectorAll('.choice-btn').forEach(btn => btn.disabled = true);

    if (answer === '4') {
        result.textContent = 'Correct!';
        result.className = 'result-badge correct';
        step2.classList.add('completed');
        step2.classList.remove('active');
        step3.classList.remove('hidden');
        step3.classList.add('visible', 'active');
    } else {
        result.textContent = '2 through midpoints + 2 through corners = 4 lines!';
        result.className = 'result-badge incorrect';
        step2.querySelectorAll('.choice-btn').forEach(btn => btn.disabled = false);
    }
}

// ========== Exercise 4: Similar vs Congruent ==========
function checkStep1Ex4(answer) {
    const result = document.getElementById('ex4-result1');
    const step1 = document.getElementById('ex4-step1');
    const step2 = document.getElementById('ex4-step2');

    step1.querySelectorAll('.choice-btn').forEach(btn => btn.disabled = true);

    if (answer === 'size') {
        result.textContent = 'Correct!';
        result.className = 'result-badge correct';
        step1.classList.add('completed');
        step1.classList.remove('active');
        step2.classList.remove('hidden');
        step2.classList.add('visible', 'active');
    } else {
        result.textContent = 'Dilation enlarges or shrinks - size changes!';
        result.className = 'result-badge incorrect';
        step1.querySelectorAll('.choice-btn').forEach(btn => btn.disabled = false);
    }
}

function checkStep2Ex4(answer) {
    const result = document.getElementById('ex4-result2');
    const step2 = document.getElementById('ex4-step2');
    const step3 = document.getElementById('ex4-step3');

    step2.querySelectorAll('.choice-btn').forEach(btn => btn.disabled = true);

    if (answer === 'similar') {
        result.textContent = 'Correct!';
        result.className = 'result-badge correct';
        step2.classList.add('completed');
        step2.classList.remove('active');
        step3.classList.remove('hidden');
        step3.classList.add('visible', 'active');
    } else {
        result.textContent = 'Different size but same shape = similar!';
        result.className = 'result-badge incorrect';
        step2.querySelectorAll('.choice-btn').forEach(btn => btn.disabled = false);
    }
}

// Complete exercise and move to next
function completeExercise(exerciseNum) {
    exercisesCompleted++;

    if (exerciseNum < 4) {
        document.getElementById(`exercise${exerciseNum}`).style.display = 'none';
        document.getElementById(`exercise${exerciseNum + 1}`).style.display = 'block';
    } else {
        // All exercises completed - enable continue button
        document.getElementById('phase3Next').disabled = false;
    }
}

// ========== Independent Practice ==========
function checkIndependent(problemNum, answer) {
    // Prevent answering twice
    if (answeredProblems[problemNum]) return;
    answeredProblems[problemNum] = true;

    const result = document.getElementById(`ind${problemNum}-result`);
    const correctAnswer = independentAnswers[problemNum];

    // Disable buttons for this problem
    const problemDiv = result.closest('.independent-problem');
    problemDiv.querySelectorAll('.choice-btn').forEach(btn => btn.disabled = true);

    studentAnswers[problemNum] = {
        answer: answerLabels[problemNum][answer],
        correct: answer === correctAnswer,
        correctAnswer: answerLabels[problemNum][correctAnswer]
    };

    if (answer === correctAnswer) {
        result.textContent = '✓';
        result.style.color = '#10b981';
        independentScore++;
    } else {
        result.textContent = '✗';
        result.style.color = '#ef4444';
    }

    independentAnswered++;

    // Update score display
    document.getElementById('independentScore').textContent = independentScore;

    // Check if all problems are completed
    if (independentAnswered === totalIndependent) {
        showFinalScore();
    }
}

function showFinalScore() {
    const finalScoreDiv = document.getElementById('finalScore');
    const finalScoreNumber = document.getElementById('finalScoreNumber');

    finalScoreNumber.textContent = `${independentScore}/${totalIndependent}`;
    finalScoreDiv.style.display = 'block';
    document.getElementById('phase4Next').disabled = false;
}

function updateFinalScores() {
    document.getElementById('finalIndScore').textContent = `${independentScore}/${totalIndependent}`;
    const overallScore = 4 + independentScore;
    document.getElementById('overallScore').textContent = `${overallScore}/14`;
}

// ========== Print Functions ==========
function printWorksheet() {
    document.body.classList.add('printing-worksheet');
    window.print();
    document.body.classList.remove('printing-worksheet');
}

function printResults() {
    // Populate print results
    const resultsContainer = document.getElementById('printIndependentResults');
    resultsContainer.innerHTML = '';

    for (let i = 1; i <= totalIndependent; i++) {
        const answer = studentAnswers[i];
        const div = document.createElement('div');
        div.className = `result-item ${answer && answer.correct ? 'correct' : 'incorrect'}`;

        if (answer) {
            div.innerHTML = `
                <span>${i}. ${problemDescriptions[i]}</span>
                <span>Your answer: ${answer.answer} ${answer.correct ? '✓' : '✗ (Correct: ' + answer.correctAnswer + ')'}</span>
            `;
        } else {
            div.innerHTML = `
                <span>${i}. ${problemDescriptions[i]}</span>
                <span>Not answered</span>
            `;
        }

        resultsContainer.appendChild(div);
    }

    const overallScore = 4 + independentScore;
    const percentage = Math.round((overallScore / 14) * 100);

    document.getElementById('printFinalScore').textContent = `${overallScore}/14`;
    document.getElementById('printPercentage').textContent = `${percentage}%`;

    document.body.classList.remove('printing-worksheet');
    window.print();
}

function restartLesson() {
    // Reset state
    currentPhase = 1;
    exercisesCompleted = 0;
    independentScore = 0;
    independentAnswered = 0;
    studentAnswers = {};
    answeredProblems = {};

    // Reset UI - phases
    document.querySelectorAll('.content-card').forEach(card => card.classList.remove('active'));
    document.getElementById('phase1').classList.add('active');

    // Reset phase dots
    document.querySelectorAll('.phase-dot').forEach((dot, index) => {
        dot.classList.remove('active', 'completed');
        if (index === 0) dot.classList.add('active');
    });

    // Reset exercises
    for (let i = 1; i <= 4; i++) {
        const exercise = document.getElementById(`exercise${i}`);
        exercise.style.display = i === 1 ? 'block' : 'none';

        // Reset steps
        for (let j = 1; j <= 3; j++) {
            const step = document.getElementById(`ex${i}-step${j}`);
            if (step) {
                step.classList.remove('completed', 'active');
                if (j === 1) {
                    step.classList.remove('hidden');
                    step.classList.add('visible', 'active');
                } else {
                    step.classList.add('hidden');
                    step.classList.remove('visible');
                }
                // Re-enable buttons
                step.querySelectorAll('.choice-btn').forEach(btn => btn.disabled = false);
            }
        }

        // Reset result badges
        const result1 = document.getElementById(`ex${i}-result1`);
        const result2 = document.getElementById(`ex${i}-result2`);
        if (result1) { result1.textContent = ''; result1.className = 'result-badge'; }
        if (result2) { result2.textContent = ''; result2.className = 'result-badge'; }
    }

    // Reset independent practice
    for (let i = 1; i <= totalIndependent; i++) {
        const result = document.getElementById(`ind${i}-result`);
        const problemDiv = result.closest('.independent-problem');

        result.textContent = '';
        problemDiv.querySelectorAll('.choice-btn').forEach(btn => btn.disabled = false);
    }

    // Reset scores and buttons
    document.getElementById('independentScore').textContent = '0';
    document.getElementById('finalScore').style.display = 'none';
    document.getElementById('phase3Next').disabled = true;
    document.getElementById('phase4Next').disabled = true;

    // Reset progress
    updateProgress();

    window.scrollTo({ top: 0, behavior: 'smooth' });
}
