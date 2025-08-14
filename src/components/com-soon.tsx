"use client";
import { Button } from "./ui/button";

export default function ComingSoon() {
  const handleBrowse = () => {
    localStorage.setItem("bypassComingSoon", "true");
    window.location.reload();
  };
  return (
    <div className="h-svh">
      <div className="m-auto flex h-full w-full flex-col items-center justify-center gap-4 text-center">
        <h1 className="flex items-center gap-1 text-4xl leading-tight font-bold md:text-5xl">
          قريباً 👀
        </h1>
        <p className="text-muted-foreground text-lg max-w-md">
          موقعنا قيد التطوير لتقديم تجربة مميزة. <br />
          ترقب وصولنا قريبًا بكل جديد ومثير!
        </p>
        <Button onClick={handleBrowse} size="lg" className="mt-4">
          تصفح الموقع
        </Button>
      </div>
    </div>
  );
}
