import React from 'react'

const page = () => {
   return (
    <div className="flex flex-col items-center justify-center h-screen">
      <h1 className="text-2xl font-bold text-red-500">Sign in failed ❌</h1>
      <a href="/" className="mt-4 underline">Go back home</a>
    </div>
  );
}

export default page