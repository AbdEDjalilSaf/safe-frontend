"use client";

import { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { api } from "@/app/lib/env";

export default function VerifyPage() {
  const token = useSearchParams().get("token");
  const router = useRouter();

  const [status, setStatus] = useState<"loading" | "success" | "error">("loading");
  const [countdown, setCountdown] = useState(3);
  const [canRetry, setCanRetry] = useState(false);

  useEffect(() => {
    if (!token) {
      setStatus("error");
      setCanRetry(false);
      return;
    }

    const verifyToken = async () => {
      try {
        await api.post("/auth/verify", { token });
        setStatus("success");
        
        let count = 3;
        const timer = setInterval(() => {
          count--;
          setCountdown(count);
          if (count === 0) {
            clearInterval(timer);
            router.push("/login");
          }
        }, 1000);
      } catch (error) {
        setStatus("error");
        setCanRetry(true);
      }
    };

    verifyToken();
  }, [token, router]);

  const handleRetry = () => {
    setStatus("loading");
    setCanRetry(false);
    
    if (!token) {
      setStatus("error");
      return;
    }

    api
      .post("/auth/verify", { token })
      .then(() => {
        setStatus("success");
        let count = 3;
        const timer = setInterval(() => {
          count--;
          setCountdown(count);
          if (count === 0) {
            clearInterval(timer);
            router.push("/login");
          }
        }, 1000);
      })
      .catch(() => {
        setStatus("error");
        setCanRetry(true);
      });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl mb-4 shadow-lg">
            <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <h1 className="text-2xl font-bold text-gray-900">Email Verification</h1>
          <p className="text-gray-600 mt-2">Please wait while we verify your email</p>
        </div>

        <div className="bg-white rounded-2xl shadow-xl p-8">
          {status === "loading" && (
            <div className="text-center">
              <div className="relative inline-flex">
                <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center">
                  <svg className="w-10 h-10 text-blue-600 animate-spin" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                </div>
                <div className="absolute inset-0 rounded-full border-4 border-blue-200 animate-ping"></div>
              </div>
              <h2 className="mt-6 text-xl font-semibold text-gray-900">Verifying your email...</h2>
              <p className="mt-2 text-gray-600">This will only take a moment</p>
              
              <div className="mt-6 w-full bg-gray-200 rounded-full h-2 overflow-hidden">
                <div className="bg-linear-to-r from-blue-600 to-purple-600 h-2 rounded-full animate-pulse" style={{ width: '70%' }}></div>
              </div>
            </div>
          )}

          {status === "success" && (
            <div className="text-center">
              <div className="relative inline-flex">
                <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center animate-bounce">
                  <svg className="w-10 h-10 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <div className="absolute inset-0 rounded-full border-4 border-green-200 animate-ping"></div>
              </div>
              <h2 className="mt-6 text-xl font-semibold text-gray-900">Email Verified!</h2>
              <p className="mt-2 text-gray-600">Your email has been successfully verified</p>
              
              <div className="mt-6 flex justify-center space-x-2">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="w-2 h-2 bg-green-500 rounded-full animate-pulse" style={{ animationDelay: `${i * 0.2}s` }}></div>
                ))}
              </div>
              
              <div className="mt-6 p-4 bg-blue-50 rounded-lg">
                <p className="text-sm text-blue-800">
                  Redirecting to login in <span className="font-bold text-lg">{countdown}</span> seconds...
                </p>
                <div className="mt-2 w-full bg-blue-200 rounded-full h-2 overflow-hidden">
                  <div 
                    className="bg-blue-600 h-2 rounded-full transition-all duration-1000 ease-linear"
                    style={{ width: `${(countdown / 3) * 100}%` }}
                  ></div>
                </div>
              </div>
              
              <button
                onClick={() => router.push("/login")}
                className="mt-6 w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold py-3 px-4 rounded-lg hover:shadow-lg transform hover:scale-105 transition-all duration-200"
              >
                Go to Login Now
              </button>
            </div>
          )}

          {status === "error" && (
            <div className="text-center">
              <div className="relative inline-flex">
                <div className="w-20 h-20 bg-red-100 rounded-full flex items-center justify-center">
                  <svg className="w-10 h-10 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </div>
                <div className="absolute inset-0 rounded-full border-4 border-red-200 animate-ping"></div>
              </div>
              <h2 className="mt-6 text-xl font-semibold text-gray-900">Verification Failed</h2>
              <p className="mt-2 text-gray-600">
                {token ? "The verification link has expired or is invalid." : "No verification token provided."}
              </p>
              
              <div className="mt-6 p-4 bg-red-50 rounded-lg border border-red-200">
                <div className="flex items-start">
                  <svg className="w-5 h-5 text-red-600 mt-0.5 mr-2 shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                  </svg>
                  <div className="text-left">
                    <p className="text-sm text-red-800 font-medium">What happened?</p>
                    <p className="text-sm text-red-700 mt-1">
                      The verification link may have expired or was already used.
                    </p>
                  </div>
                </div>
              </div>
              
              {canRetry && (
                <button
                  onClick={handleRetry}
                  className="mt-6 w-full bg-gradient-to-r from-red-600 to-pink-600 text-white font-semibold py-3 px-4 rounded-lg hover:shadow-lg transform hover:scale-105 transition-all duration-200"
                >
                  Try Again
                </button>
              )}
              
              <div className="mt-4 space-y-2">
                <button
                  onClick={() => router.push("/resend-verification")}
                  className="w-full bg-gray-100 text-gray-700 font-semibold py-3 px-4 rounded-lg hover:bg-gray-200 transition-colors duration-200"
                >
                  Request New Verification Email
                </button>
                <button
                  onClick={() => router.push("/login")}
                  className="w-full text-blue-600 font-medium py-2 hover:text-blue-700 transition-colors duration-200"
                >
                  Back to Login
                </button>
              </div>
            </div>
          )}
        </div>

        <div className="mt-8 text-center">
          <p className="text-sm text-gray-500">
            Need help? <a href="#" className="text-blue-600 hover:text-blue-700 font-medium">Contact Support</a>
          </p>
        </div>
      </div>
    </div>
  );
}