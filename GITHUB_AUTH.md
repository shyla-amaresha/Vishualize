# GitHub Authentication Setup

You're getting authentication errors because GitHub requires authentication for pushing code.

## Option 1: Use Personal Access Token (Recommended for HTTPS)

### Step 1: Create a Personal Access Token

1. Go to GitHub → Settings → Developer settings → Personal access tokens → Tokens (classic)
   - Direct link: https://github.com/settings/tokens
2. Click "Generate new token" → "Generate new token (classic)"
3. Give it a name (e.g., "Vishualize Project")
4. Select scopes: Check `repo` (full control of private repositories)
5. Click "Generate token"
6. **Copy the token immediately** (you won't see it again!)

### Step 2: Use the Token

When you push, use your token as the password:

```bash
cd /Users/sivik/Documents/Vishualize
git push -u origin main
```

When prompted:
- Username: `shyla-amaresha`
- Password: **Paste your Personal Access Token** (not your GitHub password)

### Alternative: Store credentials in macOS Keychain

```bash
git config --global credential.helper osxkeychain
```

Then push normally - macOS will store your credentials securely.

---

## Option 2: Switch to SSH (If you have SSH keys set up)

### Step 1: Check if you have SSH keys

```bash
ls -la ~/.ssh
```

Look for `id_rsa` or `id_ed25519` files.

### Step 2: If you have SSH keys, switch remote to SSH

```bash
cd /Users/sivik/Documents/Vishualize
git remote set-url origin git@github.com:shyla-amaresha/Vishualize.git
git push -u origin main
```

### Step 3: If you don't have SSH keys, create them

```bash
ssh-keygen -t ed25519 -C "your.email@example.com"
```

Then add the public key to GitHub:
1. Copy your public key: `cat ~/.ssh/id_ed25519.pub`
2. Go to GitHub → Settings → SSH and GPG keys → New SSH key
3. Paste your public key and save

---

## Quick Fix: Use Token in URL (Temporary, less secure)

You can also embed the token in the URL temporarily:

```bash
git remote set-url origin https://YOUR_TOKEN@github.com/shyla-amaresha/Vishualize.git
git push -u origin main
```

**Note:** This stores the token in plain text, so only use temporarily.

