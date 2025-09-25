import Header from "../../../components/Header"

export default function EventDetailsPage({ params }) {
  const { id } = params

  // In a real application, you would fetch event details based on the 'id'
  const event = {
    id: id,
    title: "Garba Night", // Placeholder data
    description: "An evening of traditional Garba and Dandiya dances.",
    date: "October 26, 2025",
    venue: "Community Hall, City Center",
    price: 500,
    image: "/garba-night-event.jpg",
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-600 via-purple-700 to-pink-500">
      <Header />
      <main className="container mx-auto px-6 py-12 text-white">
        <h1 className="text-4xl font-bold mb-8 text-center">{event.title}</h1>
        <div className="bg-white rounded-xl shadow-lg overflow-hidden md:flex">
          <div className="md:w-1/2">
            <img src={event.image || "/placeholder.svg"} alt={event.title} className="w-full h-full object-cover" />
          </div>
          <div className="md:w-1/2 p-8 text-gray-800">
            <h2 className="text-3xl font-bold mb-4">{event.title}</h2>
            <p className="text-lg mb-6">{event.description}</p>
            <div className="mb-4">
              <span className="font-semibold">Date:</span> {event.date}
            </div>
            <div className="mb-4">
              <span className="font-semibold">Venue:</span> {event.venue}
            </div>
            <div className="mb-6">
              <span className="font-semibold">Price:</span> ₹{event.price}
            </div>
            <button className="bg-orange-400 text-white font-bold py-3 px-6 rounded-lg w-full hover:bg-orange-500 text-lg">
              Book Ticket
            </button>
          </div>
        </div>
      </main>
    </div>
  )
}
