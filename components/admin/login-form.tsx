"use client";

import { useActionState } from "react";
import { Lock, Loader2 } from "lucide-react";
import { loginAction, type ActionState } from "@/app/admin/actions";

const initialState: ActionState = {};

export function LoginForm() {
  const [state, formAction, pending] = useActionState(
    loginAction,
    initialState
  );

  return (
    <form action={formAction} className="space-y-4">
      {state.error && (
        <div className="border-2 border-[#FF6B9D] bg-[#FF6B9D]/10 px-3 py-2 font-mono text-xs text-[#FF6B9D]">
          {state.error}
        </div>
      )}

      <div>
        <label
          htmlFor="email"
          className="mb-1.5 block font-mono text-xs font-semibold uppercase text-[#D6DCE8]"
        >
          Admin Email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          required
          autoComplete="email"
          placeholder="admin@example.com"
          className="w-full border-2 border-[#36415E] bg-[#121520] px-3 py-2.5 font-mono text-sm text-[#F4F4F6] placeholder:text-[#526288] focus:border-[#FFB800] focus:outline-none"
        />
      </div>

      <div>
        <label
          htmlFor="password"
          className="mb-1.5 block font-mono text-xs font-semibold uppercase text-[#D6DCE8]"
        >
          Password
        </label>
        <input
          id="password"
          name="password"
          type="password"
          required
          autoComplete="current-password"
          placeholder="••••••••••••"
          className="w-full border-2 border-[#36415E] bg-[#121520] px-3 py-2.5 font-mono text-sm text-[#F4F4F6] placeholder:text-[#526288] focus:border-[#FFB800] focus:outline-none"
        />
      </div>

      <button
        type="submit"
        disabled={pending}
        className="pixel-btn pixel-btn-primary w-full py-3 font-pixel text-[11px] disabled:opacity-50"
      >
        {pending ? (
          <Loader2 className="h-4 w-4 animate-spin" />
        ) : (
          <Lock className="h-4 w-4" />
        )}
        {pending ? "VERIFYING..." : "UNLOCK DASHBOARD"}
      </button>
    </form>
  );
}
