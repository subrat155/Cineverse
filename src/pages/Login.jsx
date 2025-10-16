import React, { useState } from 'react';


const Login = () => {
  const [isLogin, setIsLogin] = useState(true); // toggle between login/signup
  const [loginData, setLoginData] = useState({ email: '', password: '' });
  const [signupData, setSignupData] = useState({ name: '', email: '', password: '' });

  // handle login submit
  const handleLogin = (e) => {
    e.preventDefault();
    // Example: fetch from localStorage users
    const users = JSON.parse(localStorage.getItem('users')) || [];
    const userExists = users.find(
      (user) => user.email === loginData.email && user.password === loginData.password
    );
    if (userExists) {
      alert('Login Successful!');
      // save session if needed
    } else {
      alert('Invalid Credentials');
    }
  };

  // handle signup submit
  const handleSignup = (e) => {
    e.preventDefault();
    const users = JSON.parse(localStorage.getItem('users')) || [];
    const userExists = users.find((user) => user.email === signupData.email);
    if (userExists) {
      alert('User already exists. Please login.');
      setIsLogin(true);
      return;
    }
    users.push(signupData);
    localStorage.setItem('users', JSON.stringify(users));
    alert('Registration Successful! Please login.');
    setSignupData({ name: '', email: '', password: '' });
    setIsLogin(true);
  };

  return (
    <div className="login-container">
      <div className="login-box">
        <h2>{isLogin ? 'Login' : 'Sign Up'}</h2>

        {isLogin ? (
          <form onSubmit={handleLogin}>
            <div className="input-group">
              <label>Email</label>
              <input
                type="email"
                required
                value={loginData.email}
                onChange={(e) => setLoginData({ ...loginData, email: e.target.value })}
              />
            </div>
            <div className="input-group">
              <label>Password</label>
              <input
                type="password"
                required
                value={loginData.password}
                onChange={(e) => setLoginData({ ...loginData, password: e.target.value })}
              />
            </div>
            <button type="submit" className="btn-primary">Login</button>
            <p className="toggle-text">
              New user?{' '}
              <span onClick={() => setIsLogin(false)} className="toggle-link">Sign Up</span>
            </p>
          </form>
        ) : (
          <form onSubmit={handleSignup}>
            <div className="input-group">
              <label>Name</label>
              <input
                type="text"
                required
                value={signupData.name}
                onChange={(e) => setSignupData({ ...signupData, name: e.target.value })}
              />
            </div>
            <div className="input-group">
              <label>Email</label>
              <input
                type="email"
                required
                value={signupData.email}
                onChange={(e) => setSignupData({ ...signupData, email: e.target.value })}
              />
            </div>
            <div className="input-group">
              <label>Password</label>
              <input
                type="password"
                required
                value={signupData.password}
                onChange={(e) => setSignupData({ ...signupData, password: e.target.value })}
              />
            </div>
            <button type="submit" className="btn-primary">Sign Up</button>
            <p className="toggle-text">
              Already have an account?{' '}
              <span onClick={() => setIsLogin(true)} className="toggle-link">Login</span>
            </p>
          </form>
        )}
      </div>
    </div>
  );
};

export default Login;
