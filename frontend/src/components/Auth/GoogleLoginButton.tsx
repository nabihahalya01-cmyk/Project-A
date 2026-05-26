"use client";

const GoogleLoginButton = () => {
  const handleGoogleLogin = () => {
    const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8080";
    window.location.href = `${apiUrl}/auth/google/login`;
  };

  return (
    <button
      onClick={handleGoogleLogin}
      type="button"
      className="w-full flex items-center justify-center gap-3 px-4 py-3 border border-gray-300 rounded-4xl hover:bg-gray-50 transition-all font-medium text-gray-700 shadow-sm"
    >
      <img
        src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg"
        alt="Google Logo"
        className="w-5 h-5"
      />
      Lanjutkan dengan Google
    </button>
  );
};

export default GoogleLoginButton;