"use client";

import { useState } from "react";

export default function EmailPopup() {
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  const email = "abakrinoura1@gmail.com";

  const copyEmail = async () => {
    await navigator.clipboard.writeText(email);
    setCopied(true);

    setTimeout(() => {
      setCopied(false);
    }, 2000);
  };

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="btn-accent px-7 py-3 rounded-lg font-semibold transition-all hover:scale-105"
      >
        Email
      </button>

      {open && (
        <div
          className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/70 backdrop-blur-sm px-4"
          onClick={() => setOpen(false)}
        >
          <div
            className="theme-panel relative w-full max-w-md p-8 text-center shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setOpen(false)}
              className="absolute top-4 right-5 text-gray-400 hover:text-white text-2xl"
              aria-label="Close"
            >
              ×
            </button>

            <div className="w-14 h-14 mx-auto mb-5 rounded-full accent-gradient-bg flex items-center justify-center text-2xl">
              ✉
            </div>

            <p className="text-accent text-sm font-semibold tracking-wider uppercase mb-2">
              Contact
            </p>

            <h3 className="text-2xl font-bold text-white mb-3">Email</h3>

            <p className="text-gray-300 text-lg mb-7 break-all">{email}</p>

            <div className="flex flex-wrap gap-3 justify-center">
              <a
                href={`https://mail.google.com/mail/?view=cm&fs=1&to=${email}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-accent px-6 py-3 rounded-lg font-semibold"
              >
                Send Email
              </a>

              <button
                onClick={copyEmail}
                className="border border-accent text-accent px-6 py-3 rounded-lg font-semibold"
              >
                {copied ? "Copied ✓" : "Copy Email"}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
