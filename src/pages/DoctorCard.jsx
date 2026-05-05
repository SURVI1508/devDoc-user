import { useNavigate } from "react-router-dom";

export default function DoctorCard({ doctor }) {
  const firstAvailableDate = Object.keys(doctor.slots_booked || {})[0];
  const firstSlots = doctor.slots_booked?.[firstAvailableDate] || [];

  const formatDay = (dateStr) => {
    if (!dateStr) return "";
    const [day, month, year] = dateStr.split("_");
    return new Date(`${year}-${month}-${day}`).toLocaleDateString("en-US", {
      weekday: "short",
    });
  };
  const navigate = useNavigate();

  const timeRange =
    firstSlots.length > 0
      ? `${firstSlots[0]} - ${firstSlots[firstSlots.length - 1]}`
      : "No slots";

  return (
    <div className="w-full bg-white rounded-2xl border border-gray-100 p-5">
      {/* Top Section */}
      <div className="flex items-center gap-4">
        <img
          src={doctor.image}
          alt={doctor.name}
          className="rounded-xl w-16 aspect-square object-cover"
        />

        <div>
          <h2 className="text-lg font-semibold">{doctor.name}</h2>
          <p className="text-gray-500 text-sm">
            {doctor.speciality} | {doctor.experience} experience
          </p>

          <span className="inline-block mt-2 px-3 py-1 bg-primary/10 text-primary text-xs rounded-full">
            {doctor.speciality}
          </span>
        </div>
      </div>

      {/* Divider */}
      <div className="my-4 border-t" />

      {/* Middle Section */}
      <div className="flex justify-between items-center text-sm text-gray-600">
        {/* Time */}
        <div>
          <p className="font-medium">{formatDay(firstAvailableDate)}</p>
          <p className="text-gray-500">{timeRange}</p>
        </div>

        {/* Price */}
        <div className="text-right">
          <p className="text-lg font-semibold">₹{doctor.fees}</p>
          <p className="text-gray-500 text-xs">Starting</p>
        </div>
      </div>

      {/* Button */}
      <button
        onClick={() => {
          navigate(`/appointment/${doctor._id}`);
          scrollTo(0, 0);
        }}
        className="mt-5 w-full bg-primary text-white py-3 rounded-xl transition"
      >
        Book an appointment
      </button>
    </div>
  );
}
