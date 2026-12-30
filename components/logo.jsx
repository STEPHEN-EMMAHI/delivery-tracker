import Image from "next/image";
import logo from "../app/icon.png";

export default function Logo() {
  return <Image src={logo} alt="A location image" />;
}
