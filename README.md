# 🇨🇳 Chinesisch Vokabel-Trainer

Eine Web-Anwendung zum Lernen chinesischer Vokabeln mit automatischer Pinyin-Generierung mittels **pypinyin**.

## Features

✅ **Vokabel hinzufügen**: Gib chinesische Schriftzeichen ein, das Pinyin wird automatisch generiert  
✅ **Flexible Abfrage**: Wähle aus, ob Pinyin, Schriftzeichen oder beides verdeckt werden soll  
✅ **Aufdecken-Funktion**: Zeige die verdeckten Informationen per Klick an  
✅ **Vokabelverwaltung**: Alle Vokabeln anzeigen und löschen  
✅ **Keine API-Kosten**: Nutzt pypinyin (Open Source) statt Google Translate API

## Technologie-Stack

- **Backend**: Python 3.x mit Flask
- **Pinyin-Generierung**: pypinyin
- **Datenbank**: SQLite
- **Frontend**: HTML, CSS, JavaScript (Vanilla)

## Installation

### Voraussetzungen

- Python 3.8+ installiert
- pip (Python Package Manager)

### 1. Repository klonen oder Dateien herunterladen

```bash
cd chinese-vocab-app
```

### 2. Python-Abhängigkeiten installieren

```bash
cd backend
pip install -r requirements.txt
```

### 3. Backend starten

```bash
python app.py
```

Das Backend läuft jetzt auf: `http://localhost:5000`

### 4. Frontend öffnen

Öffne die Datei `frontend/index.html` in deinem Browser:

- **Windows**: Doppelklick auf `index.html`
- **Oder**: Rechtsklick → "Öffnen mit" → Browser wählen
- **Oder**: Live Server Extension in VS Code nutzen

## Nutzung

### Vokabel hinzufügen

1. Wechsle zum Tab **"Vokabel hinzufügen"**
2. Gib ein chinesisches Wort ein (z.B. `你好`)
3. Optional: Deutsche Übersetzung hinzufügen (z.B. `Hallo`)
4. Klicke auf **"Hinzufügen"**
5. Das Pinyin wird automatisch generiert und angezeigt (z.B. `nǐ hǎo`)

### Vokabel abfragen

1. Wechsle zum Tab **"Vokabel abfragen"**
2. Wähle den Abfrage-Modus:
   - **Nur Pinyin verdecken**: Schriftzeichen sichtbar, Pinyin verdeckt
   - **Nur Schriftzeichen verdecken**: Pinyin sichtbar, Schriftzeichen verdeckt
   - **Beides verdecken**: Sowohl Pinyin als auch Schriftzeichen verdeckt
3. Klicke auf **"Neue Vokabel"**
4. Versuche die Vokabel zu erraten
5. Klicke auf **"Antwort aufdecken"**, um die Lösung zu sehen

### Alle Vokabeln verwalten

1. Wechsle zum Tab **"Alle Vokabeln"**
2. Klicke auf **"Liste aktualisieren"**
3. Lösche Vokabeln mit dem **"Löschen"**-Button

## Projektstruktur

```
chinese-vocab-app/
│
├── backend/
│   ├── app.py              # Flask-Backend mit API-Endpoints
│   ├── requirements.txt     # Python-Abhängigkeiten
│   └── vocabulary.db        # SQLite-Datenbank (wird automatisch erstellt)
│
├── frontend/
│   ├── index.html          # Haupt-HTML-Datei
│   ├── style.css           # CSS-Styling
│   └── script.js           # JavaScript-Logik
│
└── README.md               # Diese Datei
```

## API-Endpoints

| Methode | Endpoint | Beschreibung |
|---------|----------|--------------|
| POST | `/api/vocabulary` | Neue Vokabel hinzufügen |
| GET | `/api/vocabulary` | Alle Vokabeln abrufen |
| GET | `/api/vocabulary/random` | Zufällige Vokabel für Quiz |
| DELETE | `/api/vocabulary/<id>` | Vokabel löschen |
| GET | `/api/health` | Backend-Status prüfen |

## Troubleshooting

### Backend startet nicht

- Prüfe, ob Python 3.8+ installiert ist: `python --version`
- Installiere die Abhängigkeiten: `pip install -r requirements.txt`
- Prüfe, ob Port 5000 frei ist

### Frontend kann Backend nicht erreichen

- Stelle sicher, dass das Backend läuft (`python app.py`)
- Öffne die Browser-Konsole (F12) und prüfe auf Fehlermeldungen
- Bei CORS-Problemen: flask-cors ist in requirements.txt enthalten

### Pinyin wird nicht generiert

- Prüfe, ob pypinyin installiert ist: `pip show pypinyin`
- Teste die Pinyin-Generierung direkt in Python:
  ```python
  from pypinyin import pinyin, Style
  print(pinyin('你好', style=Style.TONE))
  ```

## Erweiterungsmöglichkeiten

- 📊 Statistiken und Lernfortschritt
- 🎮 Gamification (Punkte, Streaks, Levels)
- 🔊 Audio-Aussprache (Text-to-Speech)
- 📝 Schriftzeichen-Übungen (Stroke Order)
- 👥 Nutzerverwaltung und Login
- 🌐 Deployment als Web-App

## Lizenz

Dieses Projekt ist Open Source und frei verwendbar.

## Support

Bei Fragen oder Problemen öffne ein Issue oder kontaktiere den Entwickler.

---

Viel Erfolg beim Chinesisch-Lernen! 加油！(jiā yóu!)
