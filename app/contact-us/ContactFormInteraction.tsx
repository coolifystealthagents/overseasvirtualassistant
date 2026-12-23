"use client";

import { useEffect, useRef } from "react";
import { mountContactForm } from "../lib/contact-browser";

type Props = {
  endpoint: string;
  encoding: "json" | "form";
  "data-acr-managed": "react";
  markup: string;
};

export default function ContactFormInteraction({
  endpoint,
  encoding,
  "data-acr-managed": manager,
  markup,
}: Props) {
  const formRef = useRef<HTMLFormElement>(null);
  useEffect(() => {
    const form = formRef.current;
    if (form) return mountContactForm(form, endpoint, encoding);
  }, [endpoint, encoding]);

  return (
    <form
      ref={formRef}
      id="contactPageForm"
      data-acr-managed={manager}
      data-contact-endpoint={endpoint}
      data-contact-encoding={encoding}
      method="post"
      action={endpoint}
      dangerouslySetInnerHTML={{ __html: markup }}
    />
  );
}
