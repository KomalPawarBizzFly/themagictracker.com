/* Re-mounts on every navigation, so each route fades in.
   Opacity only (no transform) to avoid layout shift; disabled for reduced motion in globals.css. */
export default function Template({ children }: { children: React.ReactNode }) {
  return <div className="page-enter">{children}</div>;
}
