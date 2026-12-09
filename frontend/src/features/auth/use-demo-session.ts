import { useSyncExternalStore } from "react";

function subscribeToSession(listener: () => void) {
  window.addEventListener("demo-session", listener);
  return () => window.removeEventListener("demo-session", listener);
}

function updateSession(active: boolean) {
  if (active) {
    sessionStorage.setItem("finance-demo", "active");
  } else {
    sessionStorage.removeItem("finance-demo");
  }
  window.dispatchEvent(new Event("demo-session"));
}

export function useDemoSession() {
  const signedIn = useSyncExternalStore(
    subscribeToSession,
    () => sessionStorage.getItem("finance-demo") === "active",
    () => false,
  );

  return {
    signedIn,
    signIn: () => updateSession(true),
    signOut: () => updateSession(false),
  };
}
