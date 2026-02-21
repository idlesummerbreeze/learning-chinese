const API_BASE_URL = 'http://localhost:5000/api';

let currentQuizVocab = null;
let isRevealed = false;

// Tab-Navigation
function showTab(tabName) {
    // Alle Tabs deaktivieren
    document.querySelectorAll('.tab-content').forEach(tab => {
        tab.classList.remove('active');
    });
    document.querySelectorAll('.tab-button').forEach(btn => {
        btn.classList.remove('active');
    });
    
    // Gewählten Tab aktivieren
    document.getElementById(`tab-${tabName}`).classList.add('active');
    event.target.classList.add('active');
    
    // Bei Tab-Wechsel spezielle Aktionen
    if (tabName === 'list') {
        loadAllVocabulary();
    }
}

// Vokabel hinzufügen
document.getElementById('add-vocab-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const chinese = document.getElementById('chinese-input').value.trim();
    const german = document.getElementById('german-input').value.trim();
    const resultDiv = document.getElementById('add-result');
    
    try {
        const response = await fetch(`${API_BASE_URL}/vocabulary`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ chinese, german })
        });
        
        const data = await response.json();
        
        if (response.ok) {
            resultDiv.className = 'result success';
            resultDiv.innerHTML = `
                ✓ Vokabel hinzugefügt!<br>
                <strong>${data.chinese}</strong> (${data.pinyin})<br>
                ${data.german || ''}
            `;
            
            // Formular zurücksetzen
            document.getElementById('add-vocab-form').reset();
        } else {
            resultDiv.className = 'result error';
            resultDiv.textContent = `✗ Fehler: ${data.error}`;
        }
    } catch (error) {
        resultDiv.className = 'result error';
        resultDiv.textContent = '✗ Verbindung zum Backend fehlgeschlagen. Läuft der Server?';
    }
});

// Quiz-Vokabel laden
async function loadQuizVocabulary() {
    const quizContainer = document.getElementById('quiz-container');
    const quizMessage = document.getElementById('quiz-message');
    const revealBtn = document.getElementById('reveal-btn');
    
    isRevealed = false;
    revealBtn.style.display = 'block';
    
    try {
        const response = await fetch(`${API_BASE_URL}/vocabulary/random`);
        const data = await response.json();
        
        if (response.ok) {
            currentQuizVocab = data;
            displayQuizVocabulary();
            quizContainer.style.display = 'block';
            quizMessage.textContent = '';
        } else {
            quizMessage.className = 'result error';
            quizMessage.textContent = '✗ Keine Vokabeln vorhanden. Füge zuerst Vokabeln hinzu!';
            quizContainer.style.display = 'none';
        }
    } catch (error) {
        quizMessage.className = 'result error';
        quizMessage.textContent = '✗ Verbindung zum Backend fehlgeschlagen.';
        quizContainer.style.display = 'none';
    }
}

// Quiz-Vokabel anzeigen
function displayQuizVocabulary() {
    const mode = document.querySelector('input[name="quiz-mode"]:checked').value;
    const chineseDiv = document.getElementById('quiz-chinese');
    const pinyinDiv = document.getElementById('quiz-pinyin');
    const germanDiv = document.getElementById('quiz-german');
    
    // Deutsche Übersetzung immer anzeigen
    germanDiv.textContent = currentQuizVocab.german || '(keine Übersetzung)';
    germanDiv.classList.remove('hidden');
    
    // Chinesisch und Pinyin je nach Modus
    if (mode === 'pinyin') {
        chineseDiv.textContent = currentQuizVocab.chinese;
        chineseDiv.classList.remove('hidden');
        pinyinDiv.textContent = currentQuizVocab.pinyin;
        pinyinDiv.classList.add('hidden');
    } else if (mode === 'chinese') {
        chineseDiv.textContent = currentQuizVocab.chinese;
        chineseDiv.classList.add('hidden');
        pinyinDiv.textContent = currentQuizVocab.pinyin;
        pinyinDiv.classList.remove('hidden');
    } else if (mode === 'both') {
        chineseDiv.textContent = currentQuizVocab.chinese;
        chineseDiv.classList.add('hidden');
        pinyinDiv.textContent = currentQuizVocab.pinyin;
        pinyinDiv.classList.add('hidden');
    }
}

// Antwort aufdecken
function revealAnswer() {
    const chineseDiv = document.getElementById('quiz-chinese');
    const pinyinDiv = document.getElementById('quiz-pinyin');
    const revealBtn = document.getElementById('reveal-btn');
    
    chineseDiv.classList.remove('hidden');
    pinyinDiv.classList.remove('hidden');
    revealBtn.style.display = 'none';
    isRevealed = true;
}

// Alle Vokabeln laden
async function loadAllVocabulary() {
    const vocabList = document.getElementById('vocab-list');
    
    try {
        const response = await fetch(`${API_BASE_URL}/vocabulary`);
        const data = await response.json();
        
        if (response.ok && data.length > 0) {
            vocabList.innerHTML = data.map(vocab => `
                <div class="vocab-item">
                    <div class="vocab-info">
                        <div class="vocab-chinese">${vocab.chinese}</div>
                        <div class="vocab-pinyin">${vocab.pinyin}</div>
                        <div class="vocab-german">${vocab.german || '(keine Übersetzung)'}</div>
                    </div>
                    <button class="btn btn-delete" onclick="deleteVocabulary(${vocab.id})">Löschen</button>
                </div>
            `).join('');
        } else {
            vocabList.innerHTML = '<p class="result info">Noch keine Vokabeln vorhanden.</p>';
        }
    } catch (error) {
        vocabList.innerHTML = '<p class="result error">✗ Verbindung zum Backend fehlgeschlagen.</p>';
    }
}

// Vokabel löschen
async function deleteVocabulary(id) {
    if (!confirm('Möchtest du diese Vokabel wirklich löschen?')) {
        return;
    }
    
    try {
        const response = await fetch(`${API_BASE_URL}/vocabulary/${id}`, {
            method: 'DELETE'
        });
        
        if (response.ok) {
            loadAllVocabulary();
        }
    } catch (error) {
        alert('Fehler beim Löschen der Vokabel.');
    }
}

// Backend-Status prüfen beim Start
async function checkBackendStatus() {
    try {
        const response = await fetch(`${API_BASE_URL}/health`);
        if (response.ok) {
            console.log('✓ Backend verbunden');
        }
    } catch (error) {
        console.error('✗ Backend nicht erreichbar. Starte das Backend mit: python backend/app.py');
    }
}

// Initialisierung
checkBackendStatus();
