(async () => {
  try {
    const body = { name: 'Demo User', email: 'demo@example.com', password: 'password123' };
    const register = await fetch('http://localhost:5000/api/auth/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body)
    });
    const regData = await register.json();
    if (register.ok) {
      console.log('REGISTER_OK', JSON.stringify(regData));
      process.exit(0);
    }

    // if already exists or register failed, try login
    const login = await fetch('http://localhost:5000/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: body.email, password: body.password })
    });
    const loginData = await login.json();
    if (login.ok) {
      console.log('LOGIN_OK', JSON.stringify(loginData));
      process.exit(0);
    }

    console.error('ERROR', register.status, regData, login.status, loginData);
    process.exit(1);
  } catch (err) {
    console.error('ERR', err);
    process.exit(1);
  }
})();
