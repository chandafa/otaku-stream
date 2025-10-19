"use client"

import React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { ArrowLeft } from "lucide-react"

export default function ForgotPasswordPage() {
  const [step, setStep] = useState<"method" | "otp" | "password" | "success">("method")
  const [selectedMethod, setSelectedMethod] = useState<"sms" | "email">("sms")
  const [otp, setOtp] = useState(["", "", "", ""])
  const [password, setPassword] = useState("")
  const [confirmPassword, setConfirmPassword] = useState("")
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [rememberMe, setRememberMe] = useState(false)
  const [countdown, setCountdown] = useState(55)
  const [isLoading, setIsLoading] = useState(false)
  const router = useRouter()

  // Countdown timer for OTP resend
  React.useEffect(() => {
    if (step === "otp" && countdown > 0) {
      const timer = setTimeout(() => setCountdown(countdown - 1), 1000)
      return () => clearTimeout(timer)
    }
  }, [countdown, step])

  const handleMethodSelect = (method: "sms" | "email") => {
    setSelectedMethod(method)
  }

  const handleContinueFromMethod = async () => {
    setIsLoading(true)
    // Simulate API call to send OTP
    await new Promise((resolve) => setTimeout(resolve, 1000))
    setStep("otp")
    setCountdown(55)
    setIsLoading(false)
  }

  const handleOtpChange = (index: number, value: string) => {
    if (value.length > 1) return
    const newOtp = [...otp]
    newOtp[index] = value
    setOtp(newOtp)

    // Auto-focus next input
    if (value && index < 3) {
      const nextInput = document.getElementById(`otp-${index + 1}`)
      nextInput?.focus()
    }
  }

  const handleOtpKeyDown = (index: number, e: React.KeyboardEvent) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      const prevInput = document.getElementById(`otp-${index - 1}`)
      prevInput?.focus()
    }
  }

  const handleNumpadClick = (num: string) => {
    const emptyIndex = otp.findIndex((val) => val === "")
    if (emptyIndex !== -1) {
      handleOtpChange(emptyIndex, num)
    }
  }

  const handleBackspace = () => {
    const lastFilledIndex = otp
      .map((val) => val)
      .reverse()
      .findIndex((val) => val !== "")
    if (lastFilledIndex !== -1) {
      const index = 3 - lastFilledIndex
      handleOtpChange(index, "")
    }
  }

  const handleVerifyOtp = async () => {
    if (otp.join("").length !== 4) return
    setIsLoading(true)
    // Simulate API call to verify OTP
    await new Promise((resolve) => setTimeout(resolve, 1000))
    setStep("password")
    setIsLoading(false)
  }

  const handleCreatePassword = async () => {
    if (password !== confirmPassword) {
      alert("Passwords do not match")
      return
    }
    if (password.length < 6) {
      alert("Password must be at least 6 characters")
      return
    }
    setIsLoading(true)
    // Simulate API call to update password
    await new Promise((resolve) => setTimeout(resolve, 1000))
    setStep("success")
    setIsLoading(false)
  }

  const handleSuccessContinue = () => {
    router.push("/login")
  }

  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center px-4 py-8">
      {/* Back Button */}
      <div className="absolute top-6 left-6">
        <button
          onClick={() => {
            if (step === "method") {
              router.back()
            } else if (step === "otp") {
              setStep("method")
            } else if (step === "password") {
              setStep("otp")
            }
          }}
          className="text-white hover:text-green-500 transition-colors"
        >
          <ArrowLeft className="w-6 h-6" />
        </button>
      </div>

      <div className="w-full max-w-md flex flex-col items-center gap-8">
        {/* Step 1: Select Method */}
        {step === "method" && (
          <>
            <h1 className="text-3xl font-bold text-white">Forgot Password</h1>

            {/* Illustration */}
            <div className="w-full h-64 flex items-center justify-center">
              <svg viewBox="0 0 200 200" className="w-full h-full max-w-xs">
                {/* Person */}
                <circle cx="100" cy="60" r="20" fill="#666" />
                <rect x="85" y="85" width="30" height="40" fill="#666" />
                <rect x="70" y="90" width="15" height="35" fill="#666" />
                <rect x="115" y="90" width="15" height="35" fill="#666" />

                {/* Clipboard */}
                <rect x="40" y="80" width="50" height="60" fill="#444" rx="4" />
                <line x1="45" y1="95" x2="85" y2="95" stroke="#666" strokeWidth="2" />
                <line x1="45" y1="110" x2="85" y2="110" stroke="#666" strokeWidth="2" />
                <line x1="45" y1="125" x2="85" y2="125" stroke="#666" strokeWidth="2" />

                {/* Green accent line */}
                <line x1="40" y1="145" x2="90" y2="145" stroke="#22C55E" strokeWidth="3" />
              </svg>
            </div>

            <p className="text-center text-muted-foreground">
              Select which contact details should we use to reset your password
            </p>

            {/* Contact Methods */}
            <div className="w-full space-y-3">
              {/* SMS Option */}
              <button
                onClick={() => handleMethodSelect("sms")}
                className={`w-full p-4 rounded-lg border-2 transition-colors text-left ${
                  selectedMethod === "sms"
                    ? "border-green-500 bg-card/50"
                    : "border-border bg-card hover:border-green-500/50"
                }`}
              >
                <div className="flex items-center gap-3">
                  <svg className="w-6 h-6 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h12a2 2 0 012 2v10a2 2 0 01-2 2h-2l-4 4v-4z"
                    />
                  </svg>
                  <div>
                    <p className="text-sm text-muted-foreground">via SMS:</p>
                    <p className="text-white font-medium">+1 111 ****99</p>
                  </div>
                </div>
              </button>

              {/* Email Option */}
              <button
                onClick={() => handleMethodSelect("email")}
                className={`w-full p-4 rounded-lg border-2 transition-colors text-left ${
                  selectedMethod === "email"
                    ? "border-green-500 bg-card/50"
                    : "border-border bg-card hover:border-green-500/50"
                }`}
              >
                <div className="flex items-center gap-3">
                  <svg className="w-6 h-6 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                    />
                  </svg>
                  <div>
                    <p className="text-sm text-muted-foreground">via Email:</p>
                    <p className="text-white font-medium">and***ley@yourdomain.com</p>
                  </div>
                </div>
              </button>
            </div>

            <Button
              onClick={handleContinueFromMethod}
              disabled={isLoading}
              className="w-full bg-green-500 hover:bg-green-600 text-black font-semibold py-6 rounded-full"
            >
              {isLoading ? "Sending..." : "Continue"}
            </Button>
          </>
        )}

        {/* Step 2: OTP Verification */}
        {step === "otp" && (
          <>
            <h1 className="text-3xl font-bold text-white">Forgot Password</h1>

            <div className="text-center">
              <p className="text-muted-foreground">
                Code has been send to {selectedMethod === "sms" ? "+1 111 ****99" : "and***ley@yourdomain.com"}
              </p>
            </div>

            {/* OTP Input Fields */}
            <div className="flex gap-3 justify-center">
              {otp.map((digit, index) => (
                <input
                  key={index}
                  id={`otp-${index}`}
                  type="text"
                  inputMode="numeric"
                  maxLength={1}
                  value={digit}
                  onChange={(e) => handleOtpChange(index, e.target.value)}
                  onKeyDown={(e) => handleOtpKeyDown(index, e)}
                  className={`w-16 h-16 text-center text-2xl font-bold rounded-lg border-2 bg-card transition-colors ${
                    digit ? "border-green-500" : "border-border"
                  } text-white focus:outline-none focus:border-green-500`}
                />
              ))}
            </div>

            {/* Countdown */}
            <p className="text-center text-muted-foreground">
              Resend code in <span className="text-green-500 font-semibold">{countdown}s</span>
            </p>

            {/* Verify Button */}
            <Button
              onClick={handleVerifyOtp}
              disabled={isLoading || otp.join("").length !== 4}
              className="w-full bg-green-500 hover:bg-green-600 text-black font-semibold py-6 rounded-full disabled:opacity-50"
            >
              {isLoading ? "Verifying..." : "Verify"}
            </Button>

            {/* Numeric Keypad */}
            <div className="w-full grid grid-cols-3 gap-3">
              {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((num) => (
                <button
                  key={num}
                  onClick={() => handleNumpadClick(num.toString())}
                  className="py-3 rounded-lg bg-card border border-border hover:bg-card/50 text-white font-semibold transition-colors"
                >
                  {num}
                </button>
              ))}
              <button
                onClick={() => handleNumpadClick("*")}
                className="py-3 rounded-lg bg-card border border-border hover:bg-card/50 text-white font-semibold transition-colors"
              >
                *
              </button>
              <button
                onClick={() => handleNumpadClick("0")}
                className="py-3 rounded-lg bg-card border border-border hover:bg-card/50 text-white font-semibold transition-colors"
              >
                0
              </button>
              <button
                onClick={handleBackspace}
                className="py-3 rounded-lg bg-card border border-border hover:bg-card/50 text-white font-semibold transition-colors"
              >
                ⌫
              </button>
            </div>
          </>
        )}

        {/* Step 3: Create New Password */}
        {step === "password" && (
          <>
            <h1 className="text-3xl font-bold text-white">Create New Password</h1>

            {/* Illustration */}
            <div className="w-full h-64 flex items-center justify-center">
              <svg viewBox="0 0 200 200" className="w-full h-full max-w-xs">
                {/* Phone */}
                <rect x="60" y="40" width="80" height="120" fill="#444" rx="8" />
                <rect x="65" y="45" width="70" height="100" fill="#333" rx="4" />

                {/* Checkmark circle */}
                <circle cx="130" cy="80" r="35" fill="#22C55E" />
                <path
                  d="M 115 80 L 125 90 L 145 70"
                  stroke="white"
                  strokeWidth="4"
                  fill="none"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />

                {/* Person */}
                <circle cx="140" cy="130" r="12" fill="#666" />
                <rect x="130" y="145" width="20" height="25" fill="#666" />
              </svg>
            </div>

            <p className="text-center text-white font-semibold">Create Your New Password</p>

            {/* Password Inputs */}
            <div className="w-full space-y-4">
              {/* Password Input */}
              <div className="relative">
                <div className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
                    />
                  </svg>
                </div>
                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="Password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full bg-card border border-border pl-12 pr-12 py-4 rounded-lg text-white placeholder:text-muted-foreground focus:outline-none focus:border-green-500"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                >
                  {showPassword ? (
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-4.803m5.596-3.856a3.375 3.375 0 11-6.75 0 3.375 3.375 0 016.75 0M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                      />
                    </svg>
                  ) : (
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                      />
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                      />
                    </svg>
                  )}
                </button>
              </div>

              {/* Confirm Password Input */}
              <div className="relative">
                <div className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
                    />
                  </svg>
                </div>
                <input
                  type={showConfirmPassword ? "text" : "password"}
                  placeholder="Confirm Password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className="w-full bg-card border border-border pl-12 pr-12 py-4 rounded-lg text-white placeholder:text-muted-foreground focus:outline-none focus:border-green-500"
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                >
                  {showConfirmPassword ? (
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-4.803m5.596-3.856a3.375 3.375 0 11-6.75 0 3.375 3.375 0 016.75 0M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                      />
                    </svg>
                  ) : (
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                      />
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                      />
                    </svg>
                  )}
                </button>
              </div>
            </div>

            {/* Remember Me Checkbox */}
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setRememberMe(!rememberMe)}
                className={`w-5 h-5 rounded border-2 flex items-center justify-center transition-colors ${
                  rememberMe ? "bg-green-500 border-green-500" : "border-green-500"
                }`}
              >
                {rememberMe && (
                  <svg className="w-3 h-3 text-black" fill="currentColor" viewBox="0 0 20 20">
                    <path
                      fillRule="evenodd"
                      d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                      clipRule="evenodd"
                    />
                  </svg>
                )}
              </button>
              <label className="text-sm text-white cursor-pointer">Remember me</label>
            </div>

            <Button
              onClick={handleCreatePassword}
              disabled={isLoading}
              className="w-full bg-green-500 hover:bg-green-600 text-black font-semibold py-6 rounded-full"
            >
              {isLoading ? "Updating..." : "Continue"}
            </Button>
          </>
        )}

        {/* Step 4: Success */}
        {step === "success" && (
          <>
            <h1 className="text-3xl font-bold text-white">Create New Password</h1>

            {/* Success Illustration */}
            <div className="w-full h-64 flex items-center justify-center">
              <svg viewBox="0 0 200 200" className="w-full h-full max-w-xs">
                {/* Decorative circles */}
                <circle cx="60" cy="50" r="8" fill="#22C55E" opacity="0.6" />
                <circle cx="140" cy="60" r="6" fill="#22C55E" opacity="0.4" />
                <circle cx="150" cy="120" r="7" fill="#22C55E" opacity="0.5" />
                <circle cx="50" cy="140" r="5" fill="#22C55E" opacity="0.3" />

                {/* Large checkmark shield */}
                <circle cx="100" cy="100" r="50" fill="#22C55E" />
                <path d="M 100 70 L 130 85 L 130 110 Q 100 130 100 130 Q 70 110 70 85 Z" fill="white" />
                <path
                  d="M 85 100 L 95 110 L 115 90"
                  stroke="#22C55E"
                  strokeWidth="4"
                  fill="none"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>

            <div className="text-center">
              <h2 className="text-2xl font-bold text-green-500 mb-2">Congratulations!</h2>
              <p className="text-muted-foreground">
                Your account is ready to use. You will be redirected to the Home page in a few seconds.
              </p>
            </div>

            {/* Remember Me Checkbox */}
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setRememberMe(!rememberMe)}
                className={`w-5 h-5 rounded border-2 flex items-center justify-center transition-colors ${
                  rememberMe ? "bg-green-500 border-green-500" : "border-green-500"
                }`}
              >
                {rememberMe && (
                  <svg className="w-3 h-3 text-black" fill="currentColor" viewBox="0 0 20 20">
                    <path
                      fillRule="evenodd"
                      d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                      clipRule="evenodd"
                    />
                  </svg>
                )}
              </button>
              <label className="text-sm text-white cursor-pointer">Remember me</label>
            </div>

            <Button
              onClick={handleSuccessContinue}
              className="w-full bg-green-500 hover:bg-green-600 text-black font-semibold py-6 rounded-full"
            >
              Continue
            </Button>
          </>
        )}
      </div>
    </div>
  )
}
