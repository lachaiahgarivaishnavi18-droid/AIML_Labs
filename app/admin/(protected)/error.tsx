"use client";
export default function AdminError({reset}: {reset:()=>void}) {
  return <div className="admin-panel"><h1>Administration could not load</h1><p>Try again. If the problem continues, check the database connection.</p>
    <button className="admin-button" onClick={reset}>Retry</button></div>;
}
