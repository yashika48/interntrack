export default function LoginPage() {
  return (
    <>
      <h1 className="text-3xl font-bold">Login</h1>
      <p className="mt-4 text-gray-600">
        Login for interns and mentors is coming soon. This form does not send data yet.
      </p>
      <form className="mt-8 flex max-w-sm flex-col gap-4">
        <label className="flex flex-col gap-1">
          Email
          <input type="email" className="rounded-lg border border-gray-300 p-3" />
        </label>
        <label className="flex flex-col gap-1">
          Password
          <input type="password" className="rounded-lg border border-gray-300 p-3" />
        </label>
        <button type="button" className="rounded-lg bg-indigo-700 p-3 font-semibold text-white">
          Continue
        </button>
      </form>
    </>
  );
}
