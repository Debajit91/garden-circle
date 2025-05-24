import React, { useContext, useState } from "react";
import { AuthContext } from "../Provider/AuthProvider";
import { Link, useNavigate } from "react-router";
import { FcGoogle } from "react-icons/fc";
import toast, { ToastBar } from "react-hot-toast";

const SignUp = () => {
  const { createUser, updateUser, googleSignIn } = useContext(AuthContext);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSignUP = (e) => {
    e.preventDefault();
    const form = e.target;
    const name = form.name.value;
    const photoURL = form.photoURL.value;
    const email = form.email.value;
    const password = form.password.value;

    const passwordRegex =
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*[\W_]).{8,}$/;

    if (!passwordRegex.test(password)) {
      setError("Password must be at least 8 characters with 1 uppercase, 1 lowercase, and 1 special character.");
      toast.error("Invalid password format");
      return;
    }
    

    createUser(email, password)
      .then(() => {
        updateUser({ displayName: name, photoURL })
          .then(() => {
            toast.success("SignUp Successful")
            navigate("/");
          })
          .catch(() => toast.error("User profile update failed."));
      })
      .catch((err) => {toast.error(err.message)
      });
  };

  const handleGoogle = () => {
    googleSignIn()
      .then(() => {
        toast.success("Google Sign In Successful!")
        navigate("/");
      })
      .catch((err) => {
        toast.error(err.message);
      });
  };

  return (
    <div className="max-w-md bg-gradient-to-b from-green-200 via-green-600 to-green-900 mx-auto my-10 p-8 rounded-xl shadow-lg border border-gray-200">
      <h2 className="text-2xl font-semibold text-center mb-6 text-green-900">SignUp</h2>

      <form onSubmit={handleSignUP} className="space-y-4">
        <label className="mb-1 font-medium">Full Name</label>
            <input
          type="text"
          name="name"
          placeholder="Full Name"
          className="w-full border rounded-md px-3 py-2"
          required
        />
        <label className="mb-1 font-medium">Photo URL</label>
        <input
          type="text"
          name="photoURL"
          placeholder="Photo URL"
          className="w-full border rounded-md px-3 py-2"
        />
        <label className="mb-1 font-medium">Email</label>
        <input
          type="email"
          name="email"
          placeholder="Email"
          className="w-full border rounded-md px-3 py-2"
          required
        />
        <label className="mb-1 font-medium">Password</label>
        <input
          type="password"
          name="password"
          placeholder="Password"
          className="w-full border rounded-md px-3 py-2"
          required
        />

        {error && <p className="text-red-500 text-sm">{error}</p>}

        <button type="submit" className="w-full bg-green-600 hover:bg-green-700 text-white py-2 rounded-md">
          SignUp
        </button>
      </form>

      <div className="divider">or</div>

      <button
        onClick={handleGoogle}
        className="btn btn-outline w-full flex items-center gap-2 justify-center"
      >
        <FcGoogle /> Continue with Google
      </button>

      <p className="text-sm text-center mt-4">
        Already have an account?{" "}
        <Link to="/auth/login" className="text-green-500 hover:underline">
          Login here
        </Link>
      </p>
    </div>
  );
};

export default SignUp;
