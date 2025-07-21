import { useState } from "react";
import axios from "axios";
import { FaTruck } from "react-icons/fa6";
import toast from "react-hot-toast";
import Spinner from "../components/Spinner";

const AddVehicle = () => {
  const [name, setName] = useState("");
  const [capacityKg, setCapacityKg] = useState("");
  const [tyres, setTyres] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await axios.post(
        `${import.meta.env.VITE_APP_BACKEND_URL}/api/vehicles`,
        { name, capacityKg, tyres },
        { withCredentials: true }
      );

      if (res.data.success) {
        toast.success(res.data.message);
        setName("");
        setCapacityKg("");
        setTyres("");
      }
    } catch (err) {
      console.log(err);
      toast.error(res.data.err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto bg-white p-6 sm:p-10 rounded-md shadow-lg mt-10">
      <h2 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-8 text-center flex items-center justify-center gap-2">
        <FaTruck className="text-2xl sm:text-3xl" />
        Add a New Vehicle
      </h2>

      {loading ? (
        <div className="flex justify-center py-10">
          <Spinner />
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Vehicle Name
            </label>
            <input
              name="name"
              placeholder="Enter vehicle name"
              className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-gray-400"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Capacity (Kg)
              </label>
              <input
                name="capacityKg"
                type="number"
                placeholder="Enter capacity"
                className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-gray-400"
                value={capacityKg}
                onChange={(e) => setCapacityKg(e.target.value)}
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Tyres
              </label>
              <input
                name="tyres"
                type="number"
                placeholder="Enter number of tyres"
                className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-gray-400"
                value={tyres}
                onChange={(e) => setTyres(e.target.value)}
                required
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full bg-gray-900 text-white font-semibold py-3 rounded-md shadow-md hover:shadow-xl hover:scale-[1.02] transition-transform duration-200"
          >
            Add Vehicle
          </button>
        </form>
      )}
    </div>
  );
};

export default AddVehicle;
