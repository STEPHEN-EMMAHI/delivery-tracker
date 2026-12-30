import Logo from "../../components/logo";
import LoginRoleTabs from "./login-role-tabs";

export default function LoginLayout({ children }) {
  return (
    <main className="min-h-screen flex flex-col items-center mt-24 px-4">
      <div className="w-full max-w-md px-4 lg:px-0">
        <div className="flex justify-center">
          <Logo />
        </div>

        <h1 className="font-bold text-2xl text-center mt-8">Login</h1>

        <LoginRoleTabs />

        {/* Swapping Form Content */}
        <div>{children}</div>
      </div>
    </main>
  );
}
