"use client";
import { Button } from "@/components/ui/button";
import { useTheme } from "next-themes";
import Image from "next/image";

export default function Home() {

  const {setTheme} = useTheme();
  return (
    <div>
      <h2>Welcome to AI Fusion Lab</h2>
      <Button>Get Started</Button>
      <Button variant="outline" onClick={() => setTheme("dark")}>Dark Mode</Button>
      <Button variant="outline" onClick={() => setTheme("light")}>Light Mode</Button>
    </div>
  );
}
