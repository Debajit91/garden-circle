import React, { useContext, useState} from 'react';
import { FcGoogle } from 'react-icons/fc';
import { AuthContext } from '../Provider/AuthProvider';
import { Link, useNavigate } from 'react-router';
import toast from 'react-hot-toast';


const Login = () => {
  const { logIn, googleSignIn } = useContext(AuthContext);
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const from = location.state?.from?.pathname || '/';

  const handleEmailLogin = (e) => {
    e.preventDefault();
    const form = e.target;
    const email = form.email.value;
    const password = form.password.value;
    
     logIn(email, password)
     .then((result)=>{
      const user = result.user;
      const displayName = user.displayName || user.email;
      toast.success(`${displayName}, Logged in Successful!`);
      navigate(from, {replace: true});
     }).      
     catch ((err)=> {
      toast.error(err.message);
      setError(err.message)
    })
  };

  const handleGoogleLogin = () => {
    googleSignIn()
    .then((result)=>{
      const user = result.user;
      const displayName = user.displayName || user.email;
      toast.success(`${displayName}, Logged in with Google Successful!`)
      navigate(from, {replace: true});
    })
    . catch ((err) => {
      toast.error(err.message);
      setError(error.message);
    })
  };

  return (
    <div className="max-w-md bg-gradient-to-b from-green-200 via-green-600 to-green-900 mx-auto my-10 p-8 rounded-xl shadow-lg border border-gray-200">
      <h2 className="text-2xl font-semibold text-center mb-6 text-green-900">Login to GardenCircle</h2>

      <form onSubmit={handleEmailLogin} className="space-y-4 ">
        <div>
          <label className="mb-1 font-medium">Email</label>
          <input type="email" name="email" placeholder='Email' required className="w-full border rounded-md px-3 py-2" />
        </div>
        <div>
          <label className="mb-1 font-medium">Password</label>
          <input type="password" name="password" placeholder='Password' required className="w-full border rounded-md px-3 py-2" />
        </div>

        {error && <p className="text-red-600 text-sm">{error}</p>}

        <button type="submit" className="w-full bg-green-600 hover:bg-green-700 text-white py-2 rounded-md">
          Login
        </button>
      </form>

      <div className="my-4 text-center text-sm text-gray-100">
        Don’t have an account?{' '}
        <Link to="/auth/signup" className="text-green-400 hover:underline font-semibold">SignUp</Link>
      </div>

      <div className="mt-6 text-center">
        <button
          onClick={handleGoogleLogin}
          className="flex items-center justify-center gap-2 border border-gray-300 px-4 py-2 rounded-md w-full hover:bg-gray-50"
        >
          <FcGoogle className="text-xl" /> Continue with Google
        </button>
      </div>
    </div>
  );
};

export default Login;
