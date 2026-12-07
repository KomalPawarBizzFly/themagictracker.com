import React from "react";

/* Decorative backdrop for the auth brand panel: a quiet grid floor receding into the distance. */
export function AuthScene3D() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      <div className="absolute inset-x-0 bottom-0 h-1/2 [perspective:600px] [mask-image:linear-gradient(to_top,black,transparent)]">
        <div className="auth-floor absolute -inset-x-1/2 bottom-[-30%] h-[160%] origin-bottom" />
      </div>
    </div>
  );
}
