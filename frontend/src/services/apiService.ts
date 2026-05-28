export const apiFetch = async (endpoint: string, options: RequestInit = {}) => {
  const baseUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8088";
  
  console.log("Mencoba fetch ke URL:", `${baseUrl}${endpoint}`);
  
  const defaultOptions: RequestInit = {
    ...options,
    credentials: "include",
    headers: {
      "Content-Type": "application/json",
      ...options.headers,
    },
  };

  try {
    // 1. Ubah menjadi 'let' agar nilainya bisa ditimpa saat retry
    let response = await fetch(`${baseUrl}${endpoint}`, defaultOptions);

    // 2. Interceptor 401: Jika token expired, coba refresh
    // Pastikan endpoint yang diakses BUKAN endpoint login atau refresh itu sendiri
    if (response.status === 401 && !endpoint.includes("/login") && !endpoint.includes("/refresh")) {
      console.log("Access Token expired, mencoba refresh token...");
      
      try {
        // Sesuaikan endpoint ini dengan rute refresh token di backend kamu
        const refreshResponse = await fetch(`${baseUrl}/api/auth/refresh`, {
          method: "POST",
          credentials: "include",
        });

        if (refreshResponse.ok) {
          console.log("Refresh token berhasil, mengulangi request asli...");
          // 3. Retry: Ulangi request asli dengan token baru yang sudah diset backend di cookie
          response = await fetch(`${baseUrl}${endpoint}`, defaultOptions);
        } else {
          // 4. Refresh token gagal (sudah expired juga) -> Logout paksa
          if (typeof window !== "undefined") {
            window.location.href = "/login"; // Lebih baik arahkan ke login daripada unauthorized
          }
          throw new Error("Sesi habis, silakan login kembali");
        }
      } catch (refreshError) {
        if (typeof window !== "undefined") {
          window.location.href = "/login";
        }
        throw new Error("Sesi habis, silakan login kembali");
      }
    }

    // 5. Tangani jika response masih tidak OK setelah retry (selain 200-299)
    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      // Mengambil errorData.error atau errorData.message tergantung format response backend kamu
      throw new Error(errorData.error || errorData.message || "Terjadi kesalahan pada server");
    }

    return await response.json();
    
  } catch (error: any) {
    // Tangkap TypeError: Failed to fetch di sini
    console.error("API Fetch Error:", error.message);
    
    if (error.message === "Failed to fetch") {
      throw new Error("Gagal terhubung ke server. Pastikan server backend berjalan.");
    }
    
    throw error;
  }
};