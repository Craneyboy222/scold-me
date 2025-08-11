import Link from 'next/link';

function Custom404() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-4">
      <h1 className="text-4xl font-bold">404 - Page Not Found</h1>
      <p className="mt-4">Sorry, we couldn't find the page you're looking for.</p>
      <Link href="/">
        <a className="mt-6 text-blue-500 underline">Go back home</a>
      </Link>
    </div>
  );
}

export default Custom404;
