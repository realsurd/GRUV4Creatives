import Link from 'next/link';

export default function SideMenu() {
  return (
    <div
      className="w-full h-full rounded-2xl overflow-hidden"
      style={{
        backgroundImage:
          "url('https://res.cloudinary.com/du153mzwk/image/upload/v1753401691/image_27_1_zd5bj5.png')",
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      <div className="backdrop-brightness-75 w-full h-full p-6 text-white">
        <div className="flex flex-col gap-6 mt-4">
          <Link href="/account" className="flex items-center gap-3">
            <span className="text-xl">👤</span>
            <span className="font-semibold">Account Details</span>
          </Link>
          <Link href="/payment" className="flex items-center gap-3">
            <span className="text-xl">💳</span>
            <span className="font-semibold">Subscribed Plan</span>
          </Link>
          <Link href="/login" className="flex items-center gap-3">
            <span className="text-xl">🚪</span>
            <span className="font-semibold">Sign Out</span>
          </Link>
        </div>
      </div>
    </div>
  );
}




