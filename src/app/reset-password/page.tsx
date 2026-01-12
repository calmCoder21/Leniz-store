"use client";

import { useState } from "react";
import Image from "next/image";
import { supabase } from "@/lib/supabase";
import { Eye, EyeOff, CheckCircle } from "lucide-react";

export default function ResetPasswordPage() {
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [show, setShow] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleReset = async () => {
    setError("");

    if (password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }

    if (password !== confirm) {
      setError("Passwords do not match.");
      return;
    }

    setLoading(true);

    const { error } = await supabase.auth.updateUser({
      password,
    });

    setLoading(false);

    if (error) {
      setError(error.message);
      return;
    }

    setSuccess(true);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-100 to-gray-200 px-4">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-xl p-8 space-y-6">

        {/* Logo */}
        <div className="flex flex-col items-center gap-2">
          <div className="relative w-14 h-14">
            <Image
              src="/Logo.jpeg"
              alt="Leniz Store"
              fill
              className="object-contain rounded-xl"
            />
          </div>
          <h1 className="text-2xl font-bold">Reset Password</h1>
          <p className="text-sm text-gray-500">
            Enter your new password below
          </p>
        </div>

        {success ? (
          <div className="flex flex-col items-center gap-4 text-center">
            <CheckCircle size={48} className="text-green-600" />
            <p className="text-green-600 font-medium">
              Password updated successfully!
            </p>
            <a
              href="/login"
              className="inline-block bg-black text-white px-6 py-3 rounded-lg font-semibold hover:opacity-90 transition"
            >
              Go to Login
            </a>
          </div>
        ) : (
          <>
            {/* New Password */}
            <div>
              <label className="text-sm font-medium">
                New Password
              </label>
              <div className="relative mt-1">
                <input
                  type={show ? "text" : "password"}
                  className="w-full border rounded-lg px-4 py-3 pr-10 focus:ring-2 focus:ring-black outline-none"
                  placeholder="••••••••"
                  onChange={(e) => setPassword(e.target.value)}
                />
                <button
                  type="button"
                  onClick={() => setShow(!show)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500"
                >
                  {show ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            {/* Confirm Password */}
            <div>
              <label className="text-sm font-medium">
                Confirm Password
              </label>
              <input
                type={show ? "text" : "password"}
                className="w-full border rounded-lg px-4 py-3 focus:ring-2 focus:ring-black outline-none"
                placeholder="••••••••"
                onChange={(e) => setConfirm(e.target.value)}
              />
            </div>

            {/* Error */}
            {error && (
              <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-lg text-sm">
                {error}
              </div>
            )}

            {/* Submit */}
            <button
              onClick={handleReset}
              disabled={loading}
              className="w-full bg-black text-white py-3 rounded-lg font-semibold hover:opacity-90 transition disabled:opacity-50"
            >
              {loading ? "Updating..." : "Reset Password"}
            </button>
          </>
        )}
      </div>
    </div>
  );
}
