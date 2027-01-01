import React, { useContext } from 'react';
import './Login.css';
import logo from '../../creative-agency-main/images/logos/logo.png';
import logoG from '../../creative-agency-main/images/logos/googleLogo.png';
import * as firebase from 'firebase/app';
import 'firebase/auth';
import 'firebase/firestore';
import firebaseConfig from './firebaseConfig';
import { Link, useHistory, useLocation } from 'react-router-dom';
import { userContext } from '../../App';

if (!firebase.apps.length && firebaseConfig.apiKey) {
  firebase.initializeApp(firebaseConfig);
}

const Login = () => {
  const { user } = useContext(userContext);
  const [loginUser, setLoginUser] = user;
  const history = useHistory();
  const location = useLocation();
  const { from } = location.state || { from: { pathname: '/' } };

  const handleGoogleSignIn = () => {
    if (!firebase.apps.length) {
      setLoginUser({
        ...loginUser,
        error: 'Firebase configuration is missing. Please check .env.',
        isSignIn: false,
      });
      return;
    }

    const provider = new firebase.auth.GoogleAuthProvider();
    firebase
      .auth()
      .signInWithPopup(provider)
      .then((result) => {
        const { displayName, email, photoURL } = result.user;
        setLoginUser({
          ...loginUser,
          name: displayName,
          email,
          photo: photoURL,
          error: '',
          isSignIn: true,
        });
        history.replace(from);
      })
      .catch((error) => {
        setLoginUser({
          ...loginUser,
          error: error.message,
          isSignIn: false,
        });
      });
  };

  return (
    <main className="login-page">
      <div className="text-center mt-4 mb-4">
        <Link to="/">
          <img src={logo} alt="Creative Agency" height="80" />
        </Link>
      </div>

      <div className="login-area">
        <div className="login-field">
          <h1>Login With</h1>
          <p className="text-muted text-center small mb-4">
            Sign in to place orders, track projects, and leave reviews.
          </p>
          <button type="button" onClick={handleGoogleSignIn} className="loginG">
            <img src={logoG} alt="" height="35" />
            <span>Continue With Google</span>
          </button>
          {loginUser.error && (
            <p className="text-danger text-center mt-3 mb-0 small" role="alert">
              {loginUser.error}
            </p>
          )}
          <small className="text-center d-block mt-3">
            Don't have an account?{' '}
            <button type="button" onClick={handleGoogleSignIn} className="login-create-link">
              Create an account
            </button>
          </small>
          <div className="text-center mt-4">
            <Link to="/" className="small text-secondary">
              &larr; Back to Home
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
};

export default Login;
