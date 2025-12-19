(async () => {
  try {
    const body = { email: 'demo@example.com', password: 'password123' };
    const login = await fetch('http://localhost:5000/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body)
    });
    const loginData = await login.json();
    if (!login.ok) {
      console.error('Login failed', loginData);
      process.exit(1);
    }
    const fs = require('fs');
    fs.writeFileSync('demo_token.txt', loginData.token, 'utf8');
    console.log('TOKEN_SAVED');
    process.exit(0);
  } catch (err) {
    console.error('ERR', err);
    process.exit(1);
  }
})();
