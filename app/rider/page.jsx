import Link from "next/link";
import Image from "next/image";
import Hamburger from "../../components/hamburger";

export default function RiderPage() {
  return (
    <main>
      <nav className="flex justify-end p-4">
        <Hamburger>
          <div>
            <p>name</p>
            <p>name</p>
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
