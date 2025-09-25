"use client"

import Image from "next/image"

export default function EventCard({ event, onBookClick }) {
  return (
    <div className="bg-white rounded-xl shadow-lg overflow-hidden">
      <Image
        src={event.image || "/placeholder.svg?height=200&width=400&query=event image"}
        alt={event.title}
        width={400}
        height={200}
        className="w-full h-48 object-cover"
      />
      <div className="p-6">
        <h3 className="text-orange-500 text-xl font-bold mb-2">{event.title}</h3>
        <p className="text-gray-600 text-sm mb-4">{event.description}</p>
        <div className="flex items-center text-gray-500 text-sm mb-2">
          <CalendarIcon className="w-4 h-4 mr-2" />
          <span>{event.date}</span>
        </div>
        <div className="flex items-center text-gray-500 text-sm mb-4">
          <MapPinIcon className="w-4 h-4 mr-2" />
          <span>{event.venue}</span>
        </div>
        <div className="flex items-center text-gray-800 text-lg font-bold mb-4">
          <span>₹{event.price}</span>
        </div>
        <button
          onClick={() => onBookClick(event)} // Added onClick handler to trigger registration modal
          className="bg-orange-400 text-white font-bold py-2 px-4 rounded-lg w-full hover:bg-orange-500"
        >
          Book Ticket
        </button>
      </div>
    </div>
  )
}

function CalendarIcon(props) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M8 2v4" />
      <path d="M16 2v4" />
      <rect width="18" height="18" x="3" y="4" rx="2" />
      <path d="M3 10h18" />
    </svg>
  )
}

function MapPinIcon(props) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M12 12.72a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3Z" />
      <path d="M12 21.8c-3.2-2.1-5.6-5.1-7-8.6a8.3 8.3 0 0 1 1.7-8.3c1.3-1.3 3.2-2.1 5.3-2.1h.1c2.1 0 4 .8 5.3 2.1a8.3 8.3 0 0 1 1.7 8.3c-1.4 3.5-3.8 6.4-7 8.6Z" />
    </svg>
  )
}
