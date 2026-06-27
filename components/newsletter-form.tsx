"use client";

import { FormEvent, useState } from "react";

export function NewsletterForm() {
  const [message, setMessage] = useState("");
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage("欢迎来到 LUMIÈRE。首封来信很快抵达。");
    event.currentTarget.reset();
  }
  return <form className="newsletter-form" onSubmit={submit}><div><label htmlFor="email">邮箱地址</label><input id="email" type="email" placeholder="you@example.com" required /><button type="submit">订阅来信</button></div>{message && <p role="status">{message}</p>}</form>;
}
