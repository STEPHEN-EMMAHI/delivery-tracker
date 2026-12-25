import LoginRoleTabs from "./login-role-tabs";

export default function LoginLayout({ children }) {
  return (
    <main className="min-h-screen flex flex-col items-center mt-24 px-4">
      <div className="w-full max-w-md">
        <h1 className="font-bold text-2xl text-center">Login</h1>

        <LoginRoleTabs />

        {/* Swapping Form Content */}
        <div>{children}</div>
      </div>
    </main>
  );
}
