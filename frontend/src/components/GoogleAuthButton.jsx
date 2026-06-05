import { useEffect, useRef, useState } from "react";
import API from "../api";

const GOOGLE_CLIENT_ID =
  process.env.REACT_APP_GOOGLE_CLIENT_ID ||
  "233134427635-da91776r1ooa1iu3hsbq0uqpacjm0oa1.apps.googleusercontent.com";

const GOOGLE_SCRIPT_ID = "google-identity-services";
const GOOGLE_SCRIPT_SRC = "https://accounts.google.com/gsi/client";

const loadGoogleScript = () => {
  const existingScript = document.getElementById(GOOGLE_SCRIPT_ID);

  if (window.google?.accounts?.id) {
    return Promise.resolve();
  }

  if (existingScript) {
    return new Promise((resolve, reject) => {
      existingScript.addEventListener("load", resolve, { once: true });
      existingScript.addEventListener("error", reject, { once: true });
    });
  }

  return new Promise((resolve, reject) => {
    const script = document.createElement("script");
    script.id = GOOGLE_SCRIPT_ID;
    script.src = GOOGLE_SCRIPT_SRC;
    script.async = true;
    script.defer = true;
    script.onload = resolve;
    script.onerror = reject;
    document.body.appendChild(script);
  });
};

export default function GoogleAuthButton({
  text = "signin_with",
  onSuccess,
  onError,
}) {
  const buttonRef = useRef(null);
  const [available, setAvailable] = useState(Boolean(GOOGLE_CLIENT_ID));

  useEffect(() => {
    let cancelled = false;

    if (!GOOGLE_CLIENT_ID) {
      setAvailable(false);
      return undefined;
    }

    loadGoogleScript()
      .then(() => {
        if (cancelled || !buttonRef.current || !window.google?.accounts?.id) {
          return;
        }

        window.google.accounts.id.initialize({
          client_id: GOOGLE_CLIENT_ID,
          callback: async (response) => {
            if (!response.credential) {
              onError?.("Google did not return a sign-in token.");
              return;
            }

            try {
              const { data } = await API.post("/auth/google", {
                credential: response.credential,
              });
              onSuccess?.(data);
            } catch (error) {
              onError?.(
                error.response?.data?.message || "Google authentication failed"
              );
            }
          },
        });

        buttonRef.current.innerHTML = "";
        window.google.accounts.id.renderButton(buttonRef.current, {
          type: "standard",
          theme: "outline",
          size: "large",
          text,
          shape: "rectangular",
          logo_alignment: "left",
          width: buttonRef.current.offsetWidth || 384,
        });
      })
      .catch(() => {
        if (!cancelled) {
          setAvailable(false);
          onError?.("Could not load Google sign-in.");
        }
      });

    return () => {
      cancelled = true;
    };
  }, [onError, onSuccess, text]);

  if (!available) {
    return (
      <button
        type="button"
        disabled
        className="w-full border border-gray-300 rounded-md px-4 py-2.5 text-sm text-gray-400"
      >
        Google sign-in unavailable
      </button>
    );
  }

  return <div ref={buttonRef} className="w-full min-h-[44px]" />;
}
