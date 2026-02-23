from flask import Flask, render_template, request, redirect, url_for, session, jsonify
from datetime import datetime
import os

app = Flask(__name__)
app.secret_key = 'dev-secret-key'

# Mock database
USERS = {
    'test@example.com': {
        'password': 'password123',
        'name': 'Test User',
    }
}

FILES = [
    {'id': 1, 'name': 'research_paper.pdf', 'size': '2.3 MB', 'user': 'test@example.com', 'date': '2024-01-15'},
    {'id': 2, 'name': 'data_analysis.csv', 'size': '1.1 MB', 'user': 'test@example.com', 'date': '2024-01-20'},
    {'id': 3, 'name': 'presentation.pptx', 'size': '5.2 MB', 'user': 'test@example.com', 'date': '2024-02-01'},
]

@app.route('/')
def index():
    return redirect(url_for('login'))

@app.route('/login', methods=['GET', 'POST'])
def login():
    if request.method == 'POST':
        email = request.form.get('email')
        password = request.form.get('password')
        
        user = USERS.get(email)
        if user and user['password'] == password:
            session['email'] = email
            return redirect(url_for('dashboard'))
        
        return render_template('login.html', error='Invalid credentials')
    
    return render_template('login.html')

# FIX BUG #1: Added authentication check - redirect unauthenticated users to login
@app.route('/dashboard')
def dashboard():
    if 'email' not in session:
        return redirect(url_for('login'))
    
    email = session['email']
    user = USERS.get(email)
    user_files = [f for f in FILES if f['user'] == email]
    
    return render_template('dashboard.html', 
                         user=user, 
                         files=user_files)

# FIX BUG #2: Resolved N+1 query - single user lookup instead of per-file lookups
# In production, use JOIN or batched queries to avoid N+1
@app.route('/api/files')
def get_files():
    if 'email' not in session:
        return jsonify({'error': 'Unauthorized'}), 401
    
    email = session['email']
    user = USERS.get(email)
    user_name = user['name'] if user else 'Unknown'
    
    result = [
        {
            'id': f['id'],
            'name': f['name'],
            'size': f['size'],
            'date': f['date'],
            'user_name': user_name,
        }
        for f in FILES if f['user'] == email
    ]
    
    return jsonify(result)

# FIX BUG #3: Added strict file extension allowlist - prevents malicious filenames like "malware.exe.pdf"
ALLOWED_EXTENSIONS = {'.pdf', '.csv', '.pptx', '.docx', '.txt', '.xlsx', '.doc'}

@app.route('/upload', methods=['POST'])
def upload():
    if 'email' not in session:
        return jsonify({'error': 'Not logged in'}), 401
    
    filename = request.form.get('filename', '').strip()
    
    # Validate: single extension from allowlist; rejects "malware.exe.pdf" (double-extension)
    parts = filename.rsplit('.', 1)
    ext, name_part = '', ''
    if len(parts) == 2:
        name_part, ext_part = parts
        ext = '.' + ext_part.lower()
    if ext in ALLOWED_EXTENSIONS and name_part and '.' not in name_part:
        new_file = {
            'id': len(FILES) + 1,
            'name': filename,
            'size': '0.5 MB',
            'user': session['email'],
            'date': datetime.now().strftime('%Y-%m-%d')
        }
        FILES.append(new_file)
        return redirect(url_for('dashboard'))
    
    return 'Invalid filename - only .pdf, .csv, .pptx, .docx, .txt, .xlsx, .doc allowed', 400

@app.route('/search')
def search():
    if 'email' not in session:
        return redirect(url_for('login'))
    
    query = request.args.get('q', '').lower()
    email = session['email']
    
    user_files = [f for f in FILES if f['user'] == email]
    
    if query:
        filtered = [f for f in user_files if query in f['name'].lower()]
        return render_template('dashboard.html', 
                             user=USERS.get(email),
                             files=filtered,
                             search_query=query)
    
    return redirect(url_for('dashboard'))

@app.route('/logout')
def logout():
    session.clear()
    return redirect(url_for('login'))

if __name__ == '__main__':
    app.run(debug=True, port=5000)
