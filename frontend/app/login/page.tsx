"use client";

import { FormEvent, useState } from "react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { useAuth } from "@/hooks/useAuth";

export default function LoginPage() {
  const [name, setName] = useState("");
  const { login } = useAuth();

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    login(name);
  }

  return (
    <section className="mx-auto max-w-md space-y-6">
      <div className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight text-slate-950">
          Sign in
        </h1>
        <p className="text-slate-600">
          This demo form stores a name in local component state only.
        </p>
      </div>
      <form className="space-y-4" onSubmit={handleSubmit}>
        <Input
          autoComplete="name"
          label="Your name"
          onChange={(event) => setName(event.target.value)}
          required
          value={name}
        />
        <Button type="submit">Continue</Button>
      </form>
    </section>
  );
}
