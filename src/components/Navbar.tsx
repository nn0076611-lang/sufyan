"use client";
import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="flex justify-between items-center p-4 bg-[#020617] border-b border-gray-800">
      <h1 className="text-xl font-bold text-cyan-400">DarkEdge</h1>

      <div className="flex gap-6 text-gray-300">
        <Link href="/">Home</Link>
        <Link href="/about">About</Link>
        <Link href="/contact">Contact</Link>
      </div>
    </nav>
  );
}