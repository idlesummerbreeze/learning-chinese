from flask import Flask, request, jsonify, send_from_directory
from flask_cors import CORS
from pypinyin import pinyin, Style
import sqlite3
import os
from datetime import datetime

# Pfad zum Frontend-Verzeichnis
FRONTEND_DIR = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'frontend')

app = Flask(__name__, static_folder=FRONTEND_DIR, static_url_path='')
CORS(app)

# Datenbank-Pfad
DB_PATH = 'vocabulary.db'

def init_db():
    """Initialisiert die Datenbank mit der Vokabel-Tabelle"""
    conn = sqlite3.connect(DB_PATH)
    cursor = conn.cursor()
    cursor.execute('''
        CREATE TABLE IF NOT EXISTS vocabulary (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            chinese TEXT NOT NULL,
            pinyin TEXT NOT NULL,
            german TEXT,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        )
    ''')
    conn.commit()
    conn.close()

def get_pinyin(chinese_text):
    """Konvertiert chinesischen Text zu Pinyin mit Tönen"""
    result = pinyin(chinese_text, style=Style.TONE, heteronym=False)
    return ' '.join([item[0] for item in result])

@app.route('/')
def index():
    """Liefert die Frontend-Startseite aus"""
    return send_from_directory(FRONTEND_DIR, 'index.html')

@app.route('/<path:path>')
def serve_static(path):
    """Liefert statische Frontend-Dateien (CSS, JS, etc.) aus"""
    return send_from_directory(FRONTEND_DIR, path)

@app.route('/api/vocabulary', methods=['POST'])
def add_vocabulary():
    """Fügt eine neue Vokabel hinzu und generiert automatisch Pinyin"""
    data = request.json
    chinese = data.get('chinese', '').strip()
    german = data.get('german', '').strip()
    
    if not chinese:
        return jsonify({'error': 'Chinesisches Wort ist erforderlich'}), 400
    
    # Pinyin automatisch generieren
    pinyin_text = get_pinyin(chinese)
    
    # In Datenbank speichern
    conn = sqlite3.connect(DB_PATH)
    cursor = conn.cursor()
    cursor.execute(
        'INSERT INTO vocabulary (chinese, pinyin, german) VALUES (?, ?, ?)',
        (chinese, pinyin_text, german)
    )
    conn.commit()
    vocab_id = cursor.lastrowid
    conn.close()
    
    return jsonify({
        'id': vocab_id,
        'chinese': chinese,
        'pinyin': pinyin_text,
        'german': german,
        'message': 'Vokabel erfol   greich hinzugefügt'
    }), 201

@app.route('/api/vocabulary', methods=['GET'])
def get_all_vocabulary():
    """Holt alle Vokabeln aus der Datenbank"""
    conn = sqlite3.connect(DB_PATH)
    cursor = conn.cursor()
    cursor.execute('SELECT id, chinese, pinyin, german, created_at FROM vocabulary ORDER BY created_at DESC')
    rows = cursor.fetchall()
    conn.close()
    
    vocabulary = []
    for row in rows:
        vocabulary.append({
            'id': row[0],
            'chinese': row[1],
            'pinyin': row[2],
            'german': row[3],
            'created_at': row[4]
        })
    
    return jsonify(vocabulary), 200

@app.route('/api/vocabulary/<int:vocab_id>', methods=['DELETE'])
def delete_vocabulary(vocab_id):
    """Löscht eine Vokabel"""
    conn = sqlite3.connect(DB_PATH)
    cursor = conn.cursor()
    cursor.execute('DELETE FROM vocabulary WHERE id = ?', (vocab_id,))
    conn.commit()
    conn.close()
    
    return jsonify({'message': 'Vokabel gelöscht'}), 200

@app.route('/api/vocabulary/random', methods=['GET'])
def get_random_vocabulary():
    """Holt eine zufällige Vokabel für die Abfrage"""
    conn = sqlite3.connect(DB_PATH)
    cursor = conn.cursor()
    cursor.execute('SELECT id, chinese, pinyin, german FROM vocabulary ORDER BY RANDOM() LIMIT 1')
    row = cursor.fetchone()
    conn.close()
    
    if not row:
        return jsonify({'error': 'Keine Vokabeln vorhanden'}), 404
    
    return jsonify({
        'id': row[0],
        'chinese': row[1],
        'pinyin': row[2],
        'german': row[3]
    }), 200

@app.route('/api/health', methods=['GET'])
def health_check():
    """Prüft ob das Backend läuft"""
    return jsonify({'status': 'ok', 'message': 'Backend läuft'}), 200

if __name__ == '__main__':
    init_db()
    print('Datenbank initialisiert')
    print('Backend läuft auf http://localhost:5000')
    app.run(debug=True, port=5000)
