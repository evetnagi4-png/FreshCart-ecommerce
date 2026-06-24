"use client";
import { useState, Suspense } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter, useSearchParams } from "next/navigation";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/context/AuthContext";

function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const redirect = searchParams.get("redirect") ?? "/";
  const { login } = useAuth();

  const [formData, setFormData] = useState({ email: "", password: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setError("");
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch("https://ecommerce.routemisr.com/api/v1/auth/signin", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Login failed");
      login(data.token);
      router.push(redirect);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <input
        type="email"
        name="email"
        placeholder="Email"
        value={formData.email}
        onChange={handleChange}
        required
        className="w-full border-b border-gray-300 py-3 outline-none focus:border-red-500 transition-colors placeholder:text-gray-400 block"
      />
      <input
        type="password"
        name="password"
        placeholder="Password"
        value={formData.password}
        onChange={handleChange}
        required
        className="w-full border-b border-gray-300 py-3 outline-none focus:border-red-500 transition-colors placeholder:text-gray-400 block"
      />

      {error && (
        <p className="text-red-500 text-sm bg-red-50 px-3 py-2 rounded-md">{error}</p>
      )}

      <div className="flex items-center justify-between pt-2">
        <Button
          type="submit"
          disabled={loading}
          className="bg-red-500 hover:bg-red-600 text-white px-12 py-6"
        >
          {loading ? "Logging in..." : "Log In"}
        </Button>
        <Link href="#" className="text-red-500 text-sm hover:underline">
          Forgot Password?
        </Link>
      </div>
    </form>
  );
}

export default function LoginPage() {
  return (
    <div className="min-h-screen flex">
      {/* Form */}
      <div className="flex-1 flex items-center justify-center px-8 py-16">
        <div className="w-full max-w-md">
          <Link href="/">
            <Image
              src="/images/freshcart-logo.svg"
              alt="FreshCart"
              width={200}
              height={50}
              className="mb-10"
            />
          </Link>
          <h1 className="text-4xl font-bold mb-2">Log in to Exclusive</h1>
          <p className="text-gray-500 mb-8">Enter your details below</p>

          <Suspense fallback={<div className="h-40 animate-pulse bg-gray-100 rounded-lg" />}>
            <LoginForm />
          </Suspense>

          <p className="mt-8 text-gray-500">
            Don&apos;t have an account?{" "}
            <Link
              href="/register"
              className="border-b border-gray-400 hover:border-red-500 hover:text-red-500 transition-colors"
            >
              Sign Up
            </Link>
          </p>
        </div>
      </div>

      {/* Image */}
      <div className="hidden lg:block flex-1 relative">
        <Image
          src="/images/slider-image-1.jpeg"
          alt="Login"
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-black/20" />
      </div>
    </div>
  );
}
