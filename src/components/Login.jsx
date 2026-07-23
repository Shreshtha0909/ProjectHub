function Login() {
  return (
    <section id="login" className="py-16 bg-white">
      <div className="max-w-md mx-auto px-6">
        <h2 className="text-3xl font-bold text-center mb-8">Login</h2>

        <div className="bg-gray-50 rounded-xl shadow p-8">
          <label className="block text-gray-700 font-semibold mb-2">
            Email
          </label>
          <input
            type="email"
            placeholder="you@example.com"
            className="w-full px-4 py-3 rounded-lg border border-gray-300 mb-4 focus:outline-none focus:border-blue-600"
          />

          <label className="block text-gray-700 font-semibold mb-2">
            Password
          </label>
          <input
            type="password"
            placeholder="••••••••"
            className="w-full px-4 py-3 rounded-lg border border-gray-300 mb-6 focus:outline-none focus:border-blue-600"
          />

          <button className="w-full bg-blue-600 text-white py-3 rounded-lg font-bold hover:bg-blue-700 transition">
            Login
          </button>

          <p className="text-center text-gray-500 text-sm mt-4">
            Don't have an account?{" "}
            <span className="text-blue-600 font-semibold cursor-pointer">
              Sign up
            </span>
          </p>
        </div>
      </div>
    </section>
  );
}

export default Login;