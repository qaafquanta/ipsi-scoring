import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <div className="flex flex-col gap-10 min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <h2 className="text-6xl font-bold">izinnn...</h2>
      <Link href="/admin" className="bg-black text-white rounded-lg font-normal px-12 py-2 text-xl hover:bg-white hover:outline hover:outline-black hover:text-black">Continue</Link>
    </div>
  );
}
