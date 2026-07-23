import Logo from "./Logo";

function Navbar() {
  return (
    <nav className="bg-white shadow-md px-8 py-4 flex justify-between items-center">
      <Logo />

      <div className="space-x-6">
        <a className="text-gray-700">Home</a>
        <a className="text-gray-700">Services</a>
        <a className="text-gray-700">About</a>
        <a className="text-gray-700">Login</a>
      </div>
    </nav>
  );
}

export default Navbar;