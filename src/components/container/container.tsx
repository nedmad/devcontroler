import React from "react";

export default function Container({ children }: { children: React.ReactNode }) {
  return (
    <>
      <section className="max-w-7xl mx-auto">{children}</section>
    </>
  );
}
