"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { apiFetch } from "@/src/services/apiService";

interface UserData {
  id: number;
  name: string;
  email: string;
  role: string;
  permissions: string[];
}

export const useValidate = () => {
  const [user, setUser] = useState<UserData | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const checkUser = async () => {
      try {
        const res = await apiFetch("/auth/validate");

        if (res.user) {
          setUser(res.user);
          router.push("/venues");
        } else {
          setUser(null);
          router.push("/login?error=unauthorized");
        }
      } catch (error) {
        setUser(null);
        router.push("/login?error=network_error");
      } finally {
        setIsLoading(false);
      }
    };

    checkUser();
  }, [router]);

  return { user, isLoading };
};
