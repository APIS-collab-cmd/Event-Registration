export default function Dashboard() {
  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <h2 className="text-3xl font-bold text-gray-800 mb-6">Your Bookings</h2>
      <div className="bg-white p-6 rounded-lg shadow-md">
        <p className="text-gray-600">You have no upcoming bookings yet. Explore events to book your first ticket!</p>
      </div>
    </div>
  )
}
