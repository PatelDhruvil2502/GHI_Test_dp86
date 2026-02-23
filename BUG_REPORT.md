# Bug Report — Flask File Manager

Below are the three bugs I identified in the assessment, along with the fixes and how to verify them.

---

## Bug #1: Dashboard accessible without login

**What's broken:**  
The dashboard route didn't check whether the user was logged in. Hitting `/dashboard` directly without a session caused the template to access `user.name` when `user` was `None`, which triggered an `AttributeError`.

**Location:** `flask-app/app.py`, lines 42–54 (dashboard route)

**Impact:**  
Security and stability: unauthenticated users could reach protected content, and the app crashed for them instead of redirecting to login.

**Fix:**  
Add a session check at the top of the route and redirect to login when no user is present.

```python
if 'email' not in session:
    return redirect(url_for('login'))
```

**Verification:**  
Go to `http://localhost:5000/dashboard` in an incognito window without logging in. You should be redirected to `/login` instead of seeing an error.

---

## Bug #2: N+1-style lookups in `/api/files`

**What's broken:**  
The files API iterated over every file and called `USERS.get(file['user'])` in each iteration. With a real database, that would mean N+1 queries (one for files, one per user lookup) and poor performance at scale.

**Location:** `flask-app/app.py`, lines 56–78 (get_files route)

**Impact:**  
Performance: unnecessary database load and slower responses as the number of files grows.

**Fix:**  
Do a single user lookup for the logged-in user before building the response, since all returned files belong to that user.

```python
user = USERS.get(email)
user_name = user['name'] if user else 'Unknown'
result = [{...} for f in FILES if f['user'] == email]
```

**Verification:**  
Log in and call `GET /api/files`. The response should look the same, but the implementation now uses O(1) user lookups instead of O(N).

---

## Bug #3: Weak file upload validation

**What's broken:**  
The upload handler only checked if the filename contained a `.`, so names like `malware.exe.pdf` or `virus.exe` were accepted. That leaves room for double-extension or other misleading filenames.

**Location:** `flask-app/app.py`, lines 80–108 (upload route)

**Impact:**  
Security: malicious or misleading filenames could be uploaded and potentially executed.

**Fix:**  
Validate against an allowlist of extensions and reject filenames with multiple extensions (e.g. `malware.exe.pdf`).

- Use `rsplit('.', 1)` to get the real extension.
- Require the extension to be in `ALLOWED_EXTENSIONS` (e.g. `.pdf`, `.csv`, `.pptx`, `.docx`, `.txt`, `.xlsx`, `.doc`).
- Reject filenames where the stem (name before the extension) contains a dot.

**Verification:**  
From the dashboard, try uploading `report.pdf` (should succeed) and `malware.exe.pdf` (should return 400). `virus.exe` should also be rejected.
