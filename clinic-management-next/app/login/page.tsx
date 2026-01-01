"use client";

import { useState } from "react";
import axios from "axios";
import { useRouter } from "next/navigation";
import { Eye, EyeOff } from "lucide-react";

type User = {
  _id: string;
  name: string;
  email: string;
  role: "clinicAdmin" | "patient";
};

type LoginResponse = {
  token: string;
  user: User;
};

type LoginProps = {
  onSwitch: () => void;
  onSuccess?: () => void;
};

export default function LoginPage({ onSwitch, onSuccess }: LoginProps) {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [emailError, setEmailError] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const handleLogin = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setEmailError("");
    setPasswordError("");

    try {
      const res = await axios.post<LoginResponse>(
        "http://localhost:5000/api/auth/login",
        { email, password }
      );

      // ✅ Save token & user
      localStorage.setItem("token", res.data.token);
      localStorage.setItem("user", JSON.stringify(res.data.user));

      // ✅ Close modal automatically
      if (onSuccess) onSuccess();

      // ✅ Redirect based on role
      if (res.data.user.role === "clinicAdmin") {
        router.push("/dashboard");
      } else {
        router.push("/");
      }
    } catch (err: any) {
      const message = err.response?.data?.message?.toLowerCase() || "invalid credentials";

      if (message.includes("email")) setEmailError("Incorrect email");
      else if (message.includes("password")) setPasswordError("Incorrect password");
      else setPasswordError("Incorrect email or password");
    }
  };

  return (
    <div className="w-full">
      <h2 className="text-2xl font-bold text-green-600 mb-6 text-center">
        Login
      </h2>

      <form onSubmit={handleLogin} className="space-y-4">
        {/* Email Field */}
        <div>
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              setEmailError("");
            }}
            className={`w-full p-3 rounded border ${
              emailError ? "border-red-500" : "border-gray-300"
            } focus:ring-2 focus:ring-green-500 outline-none`}
            required
          />
          {emailError && <p className="text-red-600 text-sm mt-1">{emailError}</p>}
        </div>

        {/* Password Field with Eye Toggle */}
        <div className="relative">
          <input
            type={showPassword ? "text" : "password"}
            placeholder="Password"
            value={password}
            onChange={(e) => {
              setPassword(e.target.value);
              setPasswordError("");
            }}
            className={`w-full p-3 rounded border ${
              passwordError ? "border-red-500" : "border-gray-300"
            } focus:ring-2 focus:ring-green-500 outline-none pr-10`}
            required
          />
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-3 top-3 text-gray-500 hover:text-gray-700"
          >
            {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
          </button>
          {passwordError && <p className="text-red-600 text-sm mt-1">{passwordError}</p>}
        </div>

        {/* Login Button */}
        <button
          type="submit"
          className="w-full bg-green-600 text-white py-3 rounded font-bold hover:bg-green-700 transition"
        >
          Login
        </button>
      </form>

      <p className="text-center mt-4 text-gray-600">
        Don’t have an account?{" "}
        <button
          onClick={onSwitch}
          className="text-green-600 font-semibold hover:underline"
        >
          Register here
        </button>
      </p>
    </div>
  );
}
