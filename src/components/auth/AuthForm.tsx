"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { Eye, EyeOff, LogIn, UserPlus } from "lucide-react";

const loginSchema = z.object({
  email: z.string().email("Enter a valid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

const registerSchema = z
  .object({
    fullName: z.string().min(2, "Enter your name or gamer tag"),
    email: z.string().email("Enter a valid email address"),
    phone: z.string().min(6, "Enter a valid phone number"),
    password: z.string().min(6, "Password must be at least 6 characters"),
    confirmPassword: z.string().min(6, "Confirm your password"),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

type LoginValues = z.infer<typeof loginSchema>;
type RegisterValues = z.infer<typeof registerSchema>;

export default function AuthForm() {
  const router = useRouter();
  const [mode, setMode] = useState<"login" | "register">("login");
  const [showPassword, setShowPassword] = useState(false);

  const loginForm = useForm<LoginValues>({
    resolver: zodResolver(loginSchema),
  });

  const registerForm = useForm<RegisterValues>({
    resolver: zodResolver(registerSchema),
  });

  const onLogin = async () => {
    await new Promise((resolve) => setTimeout(resolve, 350));
    toast.success("Signed in to preview player dashboard!");
    router.push("/dashboard");
  };

  const onRegister = async () => {
    await new Promise((resolve) => setTimeout(resolve, 350));
    toast.success("Player profile created! Redirecting to dashboard...");
    router.push("/dashboard");
  };

  return (
    <div className="mx-auto w-full max-w-md rounded-2xl border border-border-blue bg-deep-space/85 p-6 shadow-2xl sm:p-8">
      {/* Mode Switch */}
      <div className="mb-7 grid grid-cols-2 gap-2 rounded-xl border border-border-blue bg-obsidian p-1.5">
        <button
          type="button"
          onClick={() => setMode("login")}
          className={`rounded-lg py-2.5 text-xs font-bold tracking-wider transition-all ${
            mode === "login"
              ? "bg-electric-cyan text-obsidian"
              : "text-steel-gray hover:text-white"
          }`}
        >
          LOGIN
        </button>
        <button
          type="button"
          onClick={() => setMode("register")}
          className={`rounded-lg py-2.5 text-xs font-bold tracking-wider transition-all ${
            mode === "register"
              ? "bg-electric-cyan text-obsidian"
              : "text-steel-gray hover:text-white"
          }`}
        >
          REGISTER
        </button>
      </div>

      {mode === "login" ? (
        <form onSubmit={loginForm.handleSubmit(onLogin)} className="space-y-5">
          <div>
            <h2 className="font-heading text-2xl font-bold text-white">
              Welcome Back, Player
            </h2>
            <p className="mt-1 text-xs text-steel-gray">
              Sign in to view your upcoming sessions and SSPIRE profile.
            </p>
          </div>

          <div>
            <label
              htmlFor="login-email"
              className="mb-2 block text-xs font-bold tracking-wider text-steel-gray"
            >
              EMAIL ADDRESS
            </label>
            <input
              id="login-email"
              type="email"
              placeholder="player@sspire.gg"
              {...loginForm.register("email")}
              className="w-full rounded-lg border border-border-blue bg-obsidian px-4 py-3 text-sm text-white placeholder:text-steel-gray/50 focus:border-electric-cyan focus:outline-none"
            />
            {loginForm.formState.errors.email && (
              <p className="mt-1.5 text-xs text-alert">
                {loginForm.formState.errors.email.message}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="login-password"
              className="mb-2 block text-xs font-bold tracking-wider text-steel-gray"
            >
              PASSWORD
            </label>
            <div className="relative">
              <input
                id="login-password"
                type={showPassword ? "text" : "password"}
                placeholder="••••••••"
                {...loginForm.register("password")}
                className="w-full rounded-lg border border-border-blue bg-obsidian py-3 pl-4 pr-11 text-sm text-white placeholder:text-steel-gray/50 focus:border-electric-cyan focus:outline-none"
              />
              <button
                type="button"
                aria-label={showPassword ? "Hide password" : "Show password"}
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-steel-gray hover:text-white"
              >
                {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
              </button>
            </div>
            {loginForm.formState.errors.password && (
              <p className="mt-1.5 text-xs text-alert">
                {loginForm.formState.errors.password.message}
              </p>
            )}
          </div>

          <button
            type="submit"
            disabled={loginForm.formState.isSubmitting}
            className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-electric-cyan px-6 py-3.5 text-sm font-extrabold text-obsidian transition-all hover:bg-white disabled:opacity-60"
          >
            <LogIn size={17} />
            {loginForm.formState.isSubmitting ? "SIGNING IN..." : "SIGN IN"}
          </button>
        </form>
      ) : (
        <form
          onSubmit={registerForm.handleSubmit(onRegister)}
          className="space-y-4"
        >
          <div>
            <h2 className="font-heading text-2xl font-bold text-white">
              Join SSPIRE
            </h2>
            <p className="mt-1 text-xs text-steel-gray">
              Create your gamer account to book stations faster.
            </p>
          </div>

          <div>
            <label
              htmlFor="reg-name"
              className="mb-1.5 block text-xs font-bold tracking-wider text-steel-gray"
            >
              FULL NAME / GAMER TAG
            </label>
            <input
              id="reg-name"
              type="text"
              placeholder="e.g., Alex Mercer"
              {...registerForm.register("fullName")}
              className="w-full rounded-lg border border-border-blue bg-obsidian px-4 py-2.5 text-sm text-white placeholder:text-steel-gray/50 focus:border-electric-cyan focus:outline-none"
            />
            {registerForm.formState.errors.fullName && (
              <p className="mt-1 text-xs text-alert">
                {registerForm.formState.errors.fullName.message}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="reg-email"
              className="mb-1.5 block text-xs font-bold tracking-wider text-steel-gray"
            >
              EMAIL ADDRESS
            </label>
            <input
              id="reg-email"
              type="email"
              placeholder="player@sspire.gg"
              {...registerForm.register("email")}
              className="w-full rounded-lg border border-border-blue bg-obsidian px-4 py-2.5 text-sm text-white placeholder:text-steel-gray/50 focus:border-electric-cyan focus:outline-none"
            />
            {registerForm.formState.errors.email && (
              <p className="mt-1 text-xs text-alert">
                {registerForm.formState.errors.email.message}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="reg-phone"
              className="mb-1.5 block text-xs font-bold tracking-wider text-steel-gray"
            >
              PHONE / WHATSAPP
            </label>
            <input
              id="reg-phone"
              type="tel"
              placeholder="+880 1XXX-XXXXXX"
              {...registerForm.register("phone")}
              className="w-full rounded-lg border border-border-blue bg-obsidian px-4 py-2.5 text-sm text-white placeholder:text-steel-gray/50 focus:border-electric-cyan focus:outline-none"
            />
            {registerForm.formState.errors.phone && (
              <p className="mt-1 text-xs text-alert">
                {registerForm.formState.errors.phone.message}
              </p>
            )}
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="reg-password"
                className="mb-1.5 block text-xs font-bold tracking-wider text-steel-gray"
              >
                PASSWORD
              </label>
              <input
                id="reg-password"
                type="password"
                placeholder="••••••••"
                {...registerForm.register("password")}
                className="w-full rounded-lg border border-border-blue bg-obsidian px-4 py-2.5 text-sm text-white placeholder:text-steel-gray/50 focus:border-electric-cyan focus:outline-none"
              />
              {registerForm.formState.errors.password && (
                <p className="mt-1 text-xs text-alert">
                  {registerForm.formState.errors.password.message}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="reg-confirm"
                className="mb-1.5 block text-xs font-bold tracking-wider text-steel-gray"
              >
                CONFIRM
              </label>
              <input
                id="reg-confirm"
                type="password"
                placeholder="••••••••"
                {...registerForm.register("confirmPassword")}
                className="w-full rounded-lg border border-border-blue bg-obsidian px-4 py-2.5 text-sm text-white placeholder:text-steel-gray/50 focus:border-electric-cyan focus:outline-none"
              />
              {registerForm.formState.errors.confirmPassword && (
                <p className="mt-1 text-xs text-alert">
                  {registerForm.formState.errors.confirmPassword.message}
                </p>
              )}
            </div>
          </div>

          <button
            type="submit"
            disabled={registerForm.formState.isSubmitting}
            className="mt-2 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-electric-cyan px-6 py-3.5 text-sm font-extrabold text-obsidian transition-all hover:bg-white disabled:opacity-60"
          >
            <UserPlus size={17} />
            {registerForm.formState.isSubmitting
              ? "CREATING ACCOUNT..."
              : "CREATE ACCOUNT"}
          </button>
        </form>
      )}

      <p className="mt-6 border-t border-border-blue pt-4 text-center text-[11px] leading-5 text-steel-gray">
        Pre-launch account preview. Live authentication via Better Auth &amp;
        MongoDB will connect before launch.
      </p>
    </div>
  );
}
