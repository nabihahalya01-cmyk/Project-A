import LoginForm from "@/src/components/Auth/LoginForm";
import GoogleLoginButton from "@/src/components/Auth/GoogleLoginButton";

const LoginPage = () => (
  <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50 px-4">
    <div className="w-full max-w-md p-8 bg-white rounded-2xl shadow-lg border border-gray-100">
      <h1 className="text-3xl font-bold text-center text-gray-900 mb-2">
        Selamat Datang
      </h1>
      <p className="text-center text-gray-500 mb-8">Silakan masuk ke akun Anda</p>

      {/* Login Form */}
      <LoginForm />

      <div className="my-6 flex items-center before:mt-0.5 before:flex-1 before:border-t before:border-gray-200 after:mt-0.5 after:flex-1 after:border-t after:border-gray-200">
        <p className="mx-4 mb-0 text-center text-sm font-medium text-gray-400">ATAU</p>
      </div>

      {/* Google Login Button */}
      <GoogleLoginButton />

      {/* Link to Register */}
      <p className="mt-8 text-center text-sm text-gray-600">
        Belum punya akun?{" "}
        <a href="/register" className="font-semibold text-blue-600 hover:underline">
          Daftar sekarang
        </a>
      </p>
    </div>
  </div>
);

export default LoginPage;