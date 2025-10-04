"use client";

import Image from "next/image";

const tweets = [
  {
    name: "Salvador Rose",
    username: "@Salvador",
    avatar: "https://randomuser.me/api/portraits/men/51.jpg",
    text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
  },
  {
    name: "John Doe",
    username: "@John",
    avatar: "https://randomuser.me/api/portraits/men/34.jpg",
    text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
  },
  {
    name: "Mike Tyson",
    username: "@mike",
    avatar: "https://randomuser.me/api/portraits/men/78.jpg",
    text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
  },
  {
    name: "Sia",
    username: "@Sia",
    avatar: "https://randomuser.me/api/portraits/women/51.jpg",
    text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
  },
  {
    name: "Cheung",
    username: "@Cheung",
    avatar: "https://randomuser.me/api/portraits/men/34.jpg",
    text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
  },
  {
    name: "Kendra",
    username: "@Kendra",
    avatar: "https://randomuser.me/api/portraits/women/8.jpg",
    text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
  },
  {
    name: "King",
    username: "@king",
    avatar: "https://randomuser.me/api/portraits/men/5.jpg",
    text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
  },
  {
    name: "Yoda",
    username: "@yoda",
    avatar: "https://randomuser.me/api/portraits/men/50.jpg",
    text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
  },
];

export default function PopularTweets() {
  return (
    <div className="container mx-auto max-w-6xl p-4">
      <h3 className="text-[#033d0b] py-6 text-4xl text-center font-bold">
        Client Review
      </h3>

      <div className="md:columns-2 lg:columns-3 gap-6 p-4 sm:p-1 mt-2">
        {tweets.map((tweet, i) => (
          <div
            key={i}
            className="animate-in zoom-in duration-200 break-inside-avoid mb-6"
          >
            <div className="ring-1 rounded-lg flex flex-col space-y-2 p-4 bg-white hover:ring-2 ring-gray-300 hover:ring-green-400 transform duration-200 hover:shadow-green-400 hover:shadow-md z-0 relative">
              <div className="flex justify-between">
                <div className="flex space-x-4 items-center">
                  <Image
                    src={tweet.avatar}
                    alt={tweet.name}
                    width={40}
                    height={40}
                    className="w-10 h-10 rounded-full"
                  />
                  <div>
                    <div className="font-semibold">{tweet.name}</div>
                    <div className="text-sm text-gray-500">
                      {tweet.username}
                    </div>
                  </div>
                </div>
              </div>

              <p className="whitespace-pre-line">{tweet.text}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
