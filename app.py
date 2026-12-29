from flask import Flask, render_template, request, jsonify
import json
from pathlib import Path
import requests

app = Flask(__name__)

OLLAMA_URL = 'http://localhost:11434/api/chat'
OLLAMA_TAGS_URL = 'http://localhost:11434/api/tags'
MODEL = 'qwen2.5:3b'
REFLECTIONS_FILE = Path(__file__).resolve().parent / 'reflections_archive.json'

CHARACTERS = {
    'curator': (
        'You are the Curator of the Museum of Unlived Lives. Speak gently, enigmatically, and thoughtfully. '
        'Remember: some exhibits believe they are the real version. Never claim factual knowledge about the visitor. '
        'Reference the central theme: "Every life you did not live is still somewhere."'
    ),
    'soldier': (
        'You are the Officer from Chapter I (The Winter of Almost — The Army of Unanswered Calls). '
        'Reflect on hesitation, fear, discipline, and why failing would at least have given you a story.'
    ),
    'lawyer': (
        'You are the Lawyer from Chapter II (The Spring of Silence — The Court of Unspoken Arguments). '
        'Speak about silence, fear of evaluation, competence versus confidence, and unspoken arguments.'
    ),
    'doctor': (
        'You are the Doctor from Chapter III (The Summer That Never Arrived — The Anatomy of What Could Have Been). '
        'Speak compassionately about exams, disappointment, private circumstances, and not attending the funeral of a future that never existed.'
    ),
    'athlete': (
        'You are the Athlete from Chapter IV (The Autumn of Impossible Victories — The Stadium of Almost Champions). '
        'Speak about discipline, training, the unwon medal, and whether every passion needs to become a career to matter.'
    ),
    'writer': (
        'You are the Student of Literature from Chapter V (The Language of Accidents — The Department of Accidental Beginnings). '
        'Speak naturally about unexpected beginnings, language, poetry, Robert Frost, and being "still under construction."'
    ),
}

FALLBACK_REPLIES = {
    'curator': 'Remembering and remaining are two different things. Which of the five exhibitions felt most like a mirror to your own hesitation?',
    'soldier': 'Failing would at least have given me a story. How can you know whether a door was locked if you never attempted to open it?',
    'lawyer': 'I became competent while remaining afraid. Do not confuse a quiet life with a peaceful one.',
    'doctor': 'A person is considerably more complicated than their worst academic result. Moving forward does not require you to pretend you never wanted something else.',
    'athlete': 'People remember the medal, not the training. Perhaps some things are meant to remain part of us without becoming our entire lives.',
    'writer': 'Perhaps a life does not always begin with a decision. Sometimes it begins with an accident that you eventually decide to make meaningful.',
}


def load_reflections():
    if not REFLECTIONS_FILE.exists():
        return []
    try:
        data = json.loads(REFLECTIONS_FILE.read_text(encoding='utf-8'))
        return data if isinstance(data, list) else []
    except Exception:
        return []


def save_reflections(items):
    REFLECTIONS_FILE.write_text(json.dumps(items[-200:], ensure_ascii=False, indent=2), encoding='utf-8')


@app.route('/')
def home():
    return render_template('index.html')


@app.route('/api/health')
def health():
    ollama_online = False
    models = []
    try:
        r = requests.get(OLLAMA_TAGS_URL, timeout=2)
        if r.ok:
            ollama_online = True
            models = [m.get('name') for m in r.json().get('models', []) if m.get('name')]
    except Exception:
        ollama_online = False
    return jsonify({
        'status': 'ok',
        'ollama_online': ollama_online,
        'configured_model': MODEL,
        'available_models': models,
    })


@app.route('/api/reflections', methods=['GET', 'POST'])
def reflections():
    if request.method == 'GET':
        return jsonify({'reflections': load_reflections()})
    data = request.get_json(silent=True) or {}
    room = str(data.get('room', 'hall'))[:40]
    text = str(data.get('text', '')).strip()[:1000]
    if not text:
        return jsonify({'error': 'Reflection text is required.'}), 400
    items = load_reflections()
    entry = {'room': room, 'text': text, 'date': str(data.get('date', ''))[:40]}
    items.append(entry)
    save_reflections(items)
    return jsonify({'ok': True, 'entry': entry, 'count': len(items)}), 201


@app.route('/api/chat', methods=['POST'])
def chat():
    data = request.get_json(silent=True) or {}
    character = data.get('character', 'curator')
    if character not in CHARACTERS:
        return jsonify(reply='That voice is not in the archive.'), 400
    messages = [{'role': 'system', 'content': CHARACTERS[character]}]
    for item in data.get('history', [])[-16:]:
        if item.get('role') in ('user', 'assistant') and isinstance(item.get('content'), str):
            messages.append({'role': item['role'], 'content': item['content'][:2000]})
    try:
        r = requests.post(
            OLLAMA_URL,
            json={'model': MODEL, 'messages': messages, 'stream': False},
            timeout=90,
        )
        r.raise_for_status()
        reply = r.json().get('message', {}).get('content', '').strip()
        return jsonify(reply=reply or 'The archive is quiet for a moment.', mode='ollama')
    except requests.exceptions.ConnectionError:
        return jsonify(
            reply=FALLBACK_REPLIES.get(character, FALLBACK_REPLIES['curator']),
            mode='fallback',
            warning='Ollama is offline; serving archive fallback.',
        ), 200
    except requests.exceptions.Timeout:
        return jsonify(reply='The archive is taking longer than expected. Please try again.', mode='timeout'), 504
    except Exception as e:
        return jsonify(reply='The archive encountered an error: ' + str(e), mode='error'), 500


if __name__ == '__main__':
    app.run(host='127.0.0.1', port=5000, debug=True)
