"use client"

import { useState } from "react"
import Header from "../components/Header" // Import the Header component
import EventCard from "../components/EventCard"
import RegistrationForm from "../components/RegistrationForm"

export default function Home() {
  const [isModalOpen, setIsModalOpen] = useState(false) // State for modal visibility
  const [selectedEvent, setSelectedEvent] = useState(null) // State for selected event

  const events = [
    {
      id: 1,
      image: "/garba-night-event.jpg",
      title: "Garba Night",
      description: "An evening of traditional Garba and Dandiya dances.",
      date: "October 26, 2025",
      venue: "Community Hall, City Center",
      price: 500,
    },
    {
      id: 2,
      image: "/music-festival-event.jpg",
      title: "Music Festival",
      description: "A day filled with live music from various artists.",
      date: "November 15, 2025",
      venue: "Open Air Arena",
      price: 1200,
    },
    {
      id: 3,
      image: "/tech-conference-event.png",
      title: "Tech Conference",
      description: "Explore the latest in technology and innovation.",
      date: "December 1, 2025",
      venue: "Convention Center",
      price: 2500,
    },
  ]

  const handleBookClick = (event) => {
    setSelectedEvent(event)
    setIsModalOpen(true)
  }

  const handleCloseModal = () => {
    setIsModalOpen(false)
    setSelectedEvent(null)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-[var(--gradient-start)] to-[var(--gradient-end)] font-sans">
      <Header />
      <main>
        <section className="text-center py-20 text-white">
          <h1 className="text-5xl md:text-6xl font-extrabold mb-4 text-balance flex items-center justify-center">
            Upcoming Event
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="ml-4 h-10 w-10 text-white"
            >
              <rect width="18" height="18" x="3" y="4" rx="2" ry="2" />
              <line x1="16" x2="16" y1="2" y2="6" />
              <line x1="8" x2="8" y1="2" y2="6" />
              <line x1="3" x2="21" y1="10" y2="10" />
            </svg>
          </h1>
          <p className="text-xl md:text-2xl mb-8 max-w-2xl mx-auto text-pretty">
            Discover and book tickets for the most exciting events happening around you.
          </p>
          <div className="flex justify-center space-x-4">
            <button className="bg-[var(--coral-accent)] hover:bg-opacity-90 text-white font-bold py-3 px-8 rounded-full shadow-lg transition-all">
              Explore Events
            </button>
            <button className="bg-white text-[var(--coral-accent)] font-bold py-3 px-8 rounded-full shadow-lg hover:bg-gray-100 transition-all">
              Learn More
            </button>
          </div>
        </section>

        <section className="container mx-auto px-4 py-12">
          <h2 className="text-4xl font-bold text-center mb-10 text-white">Featured Events</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {events.map((event) => (
              <EventCard key={event.id} event={event} onBookClick={handleBookClick} />
            ))}
          </div>
        </section>
      </main>

      {isModalOpen && <RegistrationForm isOpen={isModalOpen} onClose={handleCloseModal} event={selectedEvent} />}
    </div>
  )
}
