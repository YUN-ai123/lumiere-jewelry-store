"use client";

import { FormEvent, useState } from "react";

export function NewsletterForm() {
  const [message, setMessage] = useState("");
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage("Welcome to LUMIÈRE. A little light will be in your inbox soon.");
    event.currentTarget.reset();
  }
  return <form className="newsletter-form" onSubmit={submit}><div><label htmlFor="email">Email address</label><input id="email" type="email" placeholder="you@example.com" required /><button type="submit">Join the List</button></div>{message && <p role="status">{message}</p>}</form>;
}
