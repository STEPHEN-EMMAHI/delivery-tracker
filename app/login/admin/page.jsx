export default function AdminLogin() {
  return (
    <form className="flex flex-col gap-4 w-full">
      {/* email */}
      <div className="flex flex-col gap-4 mb-4">
        <label htmlFor="email" className="text-sm font-medium text-gray-700">
          Email
        </label>
        <input
          id="email"
          type="email"
          placeholder="email@gmail.com"
          className="border border-gray-300 rounded-lg p-2.5 focus:outline-none focus:border-blue-500"
          required
        />
      </div>

      {/* password */}
      <div className="flex flex-col gap-4 mb-4">
        <label htmlFor="password" className="text-sm font-medium text-gray-700">
          Password
        </label>
        <input
          id="password"
          type="password"
          placeholder="***********"
          className="border border-gray-300 rounded-lg p-2.5 focus:outline-none focus:border-blue-500"
          required
        />
      </div>

      <button
        type="button"
        className="w-full bg-blue-700 text-white font-semibold py-2.5 rounded-lg"
      >
        Login As Admin
      </button>
    </form>
  );
}
