// import LoginForm from "@/src/components/Auth/LoginForm";
// import GoogleLoginButton from "@/src/components/Auth/GoogleLoginButton";

// const LoginPage = () => (
//   <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50 px-4">
//     <div className="w-full max-w-md p-8 bg-white rounded-2xl shadow-lg border border-gray-100">
//       <h1 className="text-3xl font-bold text-center text-gray-900 mb-2">
//         Selamat Datang
//       </h1>
//       <p className="text-center text-gray-500 mb-8">Silakan masuk ke akun Anda</p>

//       {/* Login Form */}
//       <LoginForm />

//       <div className="my-6 flex items-center before:mt-0.5 before:flex-1 before:border-t before:border-gray-200 after:mt-0.5 after:flex-1 after:border-t after:border-gray-200">
//         <p className="mx-4 mb-0 text-center text-sm font-medium text-gray-400">ATAU</p>
//       </div>

//       {/* Google Login Button */}
//       <GoogleLoginButton />

//       {/* Link to Register */}
//       <p className="mt-8 text-center text-sm text-gray-600">
//         Belum punya akun?{" "}
//         <a href="/register" className="font-semibold text-blue-600 hover:underline">
//           Daftar sekarang
//         </a>
//       </p>
//     </div>
//   </div>
// );

// export default LoginPage;
import LoginForm from "@/src/components/Auth/LoginForm";
import GoogleLoginButton from "@/src/components/Auth/GoogleLoginButton";
import AuthCardLayout from "@/app/components/Auth/CardLogin";
import Link from "next/link";

export default function LoginPage() {
  return (
    <div className="w-full min-h-screen bg-stone-50 flex items-center justify-center p-4 relative overflow-hidden">
      {/* Background Blobs Halaman Utama */}
      <div className="absolute top-[-80px] right-[-100px] w-[500px] h-[500px] bg-brand-pink-light/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-[-100px] left-[-100px] w-[600px] h-[600px] bg-brand-peach-light/20 rounded-full blur-3xl pointer-events-none" />

      {/* Memasang Desain Split Card */}
      <AuthCardLayout activeTab="login" title="Selamat Datang" subtitle="Silakan masuk untuk melanjutkan sesi Anda.">
        {/* Form Input dari Backend */}
        <LoginForm />

        {/* Pembatas ATAU */}
        <div className="w-full flex items-center my-2">
          <div className="flex-1 h-px bg-stone-200" />
          <span className="px-4 text-xs font-bold text-stone-400 tracking-wider uppercase">Atau</span>
          <div className="flex-1 h-px bg-stone-200" />
        </div>

        {/* Tombol Google dari Backend */}
        <GoogleLoginButton />

        {/* Tautan Navigasi Bawah */}
        <p className="mt-4 text-center text-normal text-stone-600">
          Belum punya akun?{" "}
          <Link href="/register" className="font-bold text-brand-navy hover:underline transition-all">
            Daftar sekarang
          </Link>
        </p>
      </AuthCardLayout>
    </div>
  );
}
