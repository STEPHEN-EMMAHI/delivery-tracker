import Image from "next/image";
import Link from "next/link";

import Hamburger from "../../components/hamburger";
import profile from "../../public/images/profile.jpg";

export default function RiderPage() {
  return (
    <main>
      <nav className="flex justify-end p-4">
        <Hamburger>
          <div className="flex flex-col gap-2">
            <div className="flex gap-4 items-center">
              <Link href="/rider">
                <Image
                  src={profile}
                  alt="Your profile picture"
                  width="70"
                  height="50"
                  className="rounded-full object-cover"
                />
              </Link>
              <span className="text-sm">name</span>
            </div>
            <p>ID Number</p>
          </div>
        </Hamburger>
      </nav>
      <div className="flex justify-center">
        <button
          type="button"
          className="text-red-600 font-bold p-2 transition active:bg-red-100"
        >
          Sign Out
        </button>
      </div>
    </main>
  );
}
