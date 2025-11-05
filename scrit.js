// Data Pertanyaan Berdasarkan Materi Slide
const questions = [
    {
        [cite_start]// Berdasarkan sumber [cite: 4, 8]
        question: "Faktor yang membentuk hierarki sosial dalam masyarakat dan menentukan kondisi kehidupan seseorang, seperti pendidikan, pekerjaan, dan pendapatan, disebut...",
        answers: [
            { text: "Faktor Individual", correct: false },
            { text: "Faktor Struktural (Structural Determinants)", correct: true }, 
            { text: "Faktor Perantara (Intermediate Determinants)", correct: false },
            { text: "Faktor Mesosistem", correct: false }
        ]
    },
    {
        [cite_start]// Berdasarkan sumber [cite: 5, 10]
        question: "Faktor yang menghubungkan kondisi sosial dengan hasil kesehatan, seperti lingkungan tempat tinggal, kondisi kerja, dan akses terhadap layanan kesehatan, disebut...",
        answers: [
            { text: "Faktor Struktural", correct: false },
            { text: "Faktor Perantara (Intermediate Determinants)", correct: true }, 
            { text: "Faktor Individual", correct: false },
            { text: "Faktor Kronosistem", correct: false }
        ]
    },
    {
        [cite_start]// Berdasarkan sumber [cite: 6, 11, 12]
        question: "Perilaku individu seperti kebiasaan merokok, pola makan, dan aktivitas fisik diklasifikasikan sebagai...",
        answers: [
            { text: "Faktor Struktural", correct: false },
            { text: "Faktor Perantara", correct: false },
            { text: "Faktor Individual", correct: true }, 
            { text: "Eksosistem", correct: false }
        ]
    },
    {
        [cite_start]// Berdasarkan sumber [cite: 26, 27, 28]
        question: "Hubungan antar unsur dalam mikrosistem, misalnya hubungan antara orang tua dan guru yang memengaruhi perilaku kesehatan anak, adalah tingkat...",
        answers: [
            { text: "Mikrosistem", correct: false },
            { text: "Mesosistem", correct: true }, 
            { text: "Eksosistem", correct: false },
            { text: "Makrosistem", correct: false }
        ]
    },
    {
        [cite_start]// Berdasarkan sumber [cite: 29, 30, 31]
        question: "Kebijakan tempat kerja orang tua yang memengaruhi waktu makan dan perawatan anak (pengaruh tidak langsung) termasuk dalam tingkat...",
        answers: [
            { text: "Mikrosistem", correct: false },
            { text: "Mesosistem", correct: false },
            { text: "Eksosistem", correct: true }, 
            { text: "Kronosistem", correct: false }
        ]
    },
    {
        [cite_start]// Berdasarkan sumber [cite: 38, 39]
        question: "Teori yang menyatakan bahwa orang dengan modal sosial tinggi (jaringan dan hubungan kuat) lebih sehat karena lebih banyak dukungan adalah...",
        answers: [
            { text: "Teori Stres Sosial", correct: false },
            { text: "Teori Ekologi Sosial", correct: false },
            { text: "Teori Dukungan Sosial", correct: false },
            { text: "Teori Kapital Sosial (Pierre Bourdieu)", correct: true } 
        ]
    },
    {
        [cite_start]// Berdasarkan sumber [cite: 51, 52]
        question: "Menurut Teori Stres Sosial (Wilkinson & Marmot), apa yang terjadi akibat ketimpangan sosial dan ekonomi yang berdampak negatif pada kesehatan?",
        answers: [
            { text: "Peningkatan Kohesi Sosial", correct: false },
            { text: "Stres kronis", correct: true }, 
            { text: "Peningkatan Akses Layanan Kesehatan", correct: false },
            { text: "Penguatan Norma Timbal Balik", correct: false }
        ]
    },
    {
        [cite_start]// Berdasarkan sumber [cite: 76, 77, 78]
        question: "Bantuan konkret atau materi, seperti 'Keluarga membantu biaya pengobatan,' merupakan contoh dari jenis Dukungan Sosial...",
        answers: [
            { text: "Dukungan Emosional", correct: false },
            { text: "Dukungan Informasional", correct: false },
            { text: "Dukungan Instrumental", correct: true }, 
            { text: "Dukungan Penilaian (Appraisal)", correct: false }
        ]
    }
];

let currentQuestionIndex = 0;
let score = 0;

// Mendapatkan elemen DOM dari HTML
const questionText = document.getElementById('question-text');
const answerButtons = document.getElementById('answer-buttons');
const nextButton = document.getElementById('next-button');
const quizContainer = document.getElementById('quiz-container');
const resultContainer = document.getElementById('result-container');
const finalScore = document.getElementById('final-score');
const restartButton = document.getElementById('restart-button');

// --- Fungsi Utama Game ---

function startQuiz() {
    currentQuestionIndex = 0;
    score = 0;
    quizContainer.style.display = 'block';
    resultContainer.style.display = 'none';
    nextButton.style.display = 'none';
    nextButton.innerHTML = 'Next'; // Reset teks tombol 'Next'
    showQuestion();
}

function showQuestion() {
    resetState();
    let currentQuestion = questions[currentQuestionIndex];
    let questionNo = currentQuestionIndex + 1;
    questionText.innerHTML = `${questionNo}. ${currentQuestion.question}`;

    currentQuestion.answers.forEach(answer => {
        const button = document.createElement('button');
        button.innerHTML = answer.text;
        button.classList.add('btn');
        if (answer.correct) {
            button.dataset.correct = answer.correct;
        }
        button.addEventListener('click', selectAnswer);
        answerButtons.appendChild(button);
    });
}

function resetState() {
    nextButton.style.display = 'none';
    while (answerButtons.firstChild) {
        answerButtons.removeChild(answerButtons.firstChild);
    }
}

function selectAnswer(e) {
    const selectedBtn = e.target;
    const isCorrect = selectedBtn.dataset.correct === 'true';

    // Highlight Jawaban
    Array.from(answerButtons.children).forEach(button => {
        if (button.dataset.correct === 'true') {
            button.classList.add('correct');
        } else {
            button.classList.add('wrong');
        }
        button.disabled = true; // Nonaktifkan semua tombol setelah memilih
    });

    // Update Skor
    if (isCorrect) {
        score++;
    }

    // Tampilkan tombol Next atau Lihat Hasil
    if (currentQuestionIndex < questions.length - 1) {
        nextButton.style.display = 'block';
    } else {
        nextButton.innerHTML = 'Lihat Hasil';
        nextButton.style.display = 'block';
    }
}

function handleNextButton() {
    currentQuestionIndex++;
    if (currentQuestionIndex < questions.length) {
        showQuestion();
    } else {
        showResult();
    }
}

function showResult() {
    quizContainer.style.display = 'none';
    resultContainer.style.display = 'block';
    finalScore.innerHTML = `Anda berhasil menjawab **${score}** dari **${questions.length}** pertanyaan dengan benar.`;
}

// Event Listeners
nextButton.addEventListener('click', handleNextButton);
restartButton.addEventListener('click', startQuiz);

// Mulai Game saat halaman dimuat
startQuiz();