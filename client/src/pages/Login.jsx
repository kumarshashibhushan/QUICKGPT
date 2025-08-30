import React, { useState } from 'react'

const Login = () => {
  const [state, setState] = useState("login");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-50 px-4">
      <div className="w-full max-w-md bg-white border border-gray-200 rounded-lg shadow-xl p-6">
        <form 
          onSubmit={handleSubmit} 
          className="flex flex-col gap-3 text-gray-600"
        >
          <p className="text-2xl font-medium text-center mb-2">
            <span className="text-purple-700">User</span>{" "}
            {state === "login" ? "Login" : "Sign Up"}
          </p>

          {state === "register" && (
            <div>
              <p className="text-sm font-medium">Name</p>
              <input
                onChange={(e) => setName(e.target.value)}
                value={name}
                placeholder="type here"
                className="border border-gray-300 rounded w-full p-2 mt-1 outline-purple-700"
                type="text"
                required
              />
            </div>
          )}

          <div>
            <p className="text-sm font-medium">Email</p>
            <input
              onChange={(e) => setEmail(e.target.value)}
              value={email}
              placeholder="type here"
              className="border border-gray-300 rounded w-full p-2 mt-1 outline-purple-700"
              type="email"
              required
            />
          </div>

          <div>
            <p className="text-sm font-medium">Password</p>
            <input
              onChange={(e) => setPassword(e.target.value)}
              value={password}
              placeholder="type here"
              className="border border-gray-300 rounded w-full p-2 mt-1 outline-purple-700"
              type="password"
              required
            />
          </div>

          {state === "register" ? (
            <p className="text-sm">
              Already have an account?{" "}
              <span
                onClick={() => setState("login")}
                className="text-purple-700 cursor-pointer"
              >
                Login here
              </span>
            </p>
          ) : (
            <p className="text-sm">
              Don’t have an account?{" "}
              <span
                onClick={() => setState("register")}
                className="text-purple-700 cursor-pointer"
              >
                Sign up
              </span>
            </p>
          )}

          <button
            type="submit"
            className="mt-2 bg-purple-700 hover:bg-purple-800 transition-all text-white w-full py-2 rounded-md cursor-pointer"
          >
            {state === "register" ? "Create Account" : "Login"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default Login;
