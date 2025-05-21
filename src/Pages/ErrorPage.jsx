import React from 'react';
import { Helmet } from 'react-helmet';
import { Link } from 'react-router';

const ErrorPage = () => {
    return (
        <>
    <Helmet>
            <title>Error | 404</title>
            <meta
              name="description"
              content="Welcome to Event Explorer - Discover and reserve seats at the best upcoming events!"
            />
          </Helmet>
    <div className="min-h-screen bg-white text-green-900 flex flex-col items-center justify-center p-8 rounded-xl">
      <h1 className="text-6xl font-bold text-green-900 mb-4">404</h1>
      <p className="text-2xl font-semibold mb-2">Page Not Found</p>
      <p className="text-gray-400 mb-6 text-center max-w-md">
        Oops! The page you are looking for might have been removed or doesn’t
        exist.
      </p>
      <Link
        to="/"
        className="bg-green-700 hover:bg-green-800 text-white px-6 py-2 rounded transition"
      >
        Go to Home
      </Link>
    </div>
    </>
    );
};

export default ErrorPage;