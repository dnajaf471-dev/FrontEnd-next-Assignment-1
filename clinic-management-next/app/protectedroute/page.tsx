// app/components/ProtectedRoute.tsx
"use client";

import { useRouter } from "next/navigation";
import { useEffect, ReactNode, useState } from "react";

interface ProtectedRouteProps {
  children: ReactNode;
}

const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ children }) => {
  const router = useRouter();
  const [isAllowed, setIsAllowed] = useState<boolean | null>(null); // null = checking

  useEffect(() => {
    const token = localStorage.getItem("token");
    const userJSON = localStorage.getItem("user");

    if (!token || !userJSON) {
      router.replace("/"); // redirect to home
      setIsAllowed(false);
      return;
    }

    try {
      const user = JSON.parse(userJSON);
      if (user.role !== "clinicAdmin") {
        router.replace("/"); // non-admin
        setIsAllowed(false);
        return;
      }
      setIsAllowed(true); // admin allowed
    } catch {
      router.replace("/"); // invalid user JSON
      setIsAllowed(false);
    }
  }, [router]);

  if (isAllowed === null) {
    return (
      <div className="flex items-center justify-center h-screen text-gray-700">
        Loading...
      </div>
    );
  }

  if (!isAllowed) return null; // already redirected

  return <>{children}</>;
};

export default ProtectedRoute;
