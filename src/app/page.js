// src/app/page.js
// This is the main page of your website.
// It detects the user's city from their IP address and displays the correct content.
// All styling is done using Tailwind CSS classes.

import { headers } from 'next/headers';
import { contentByCity } from '../../lib/data';

export default function Home() {
  const headerList = headers();
  // Vercel provides the user's city in this header when deployed.
  const cityHeader = headerList.get('x-vercel-ip-city')?.replace('%20', ' ') || 'default';
  const city = cityHeader.toLowerCase();
  
  // Select content based on the detected city, or show default content.
  const pageContent = contentByCity[city] || contentByCity.default;

  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-gray-100 p-4 sm:p-8">
      <div className="w-full max-w-3xl rounded-xl bg-white p-6 text-center shadow-lg sm:p-10">
        <h1 className="mb-2 text-3xl font-bold text-gray-800 sm:text-4xl">
          {pageContent.title}
        </h1>
        <p className="mb-8 text-base text-gray-600 sm:text-lg">
          {pageContent.content}
        </p>

        <h2 className="mb-4 mt-8 text-2xl font-semibold text-gray-700">
          Join WhatsApp Groups
        </h2>
        <div className="flex w-full flex-col gap-4">
          {pageContent.groups.map((group, index) => (
            <a
              key={index}
              href={group.link}
              className="block rounded-lg border border-gray-200 bg-gray-50 p-5 text-left transition duration-300 ease-in-out hover:border-blue-500 hover:bg-blue-50 hover:shadow-md"
              target="_blank"
              rel="noopener noreferrer"
            >
              <h3 className="mb-1 text-lg font-semibold text-blue-700">
                {group.name}
              </h3>
              <p className="text-sm text-gray-600">
                Click here to join the group and connect with professionals.
              </p>
            </a>
          ))}
        </div>
      </div>
    </main>
  );
}
