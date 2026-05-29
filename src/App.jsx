import { useState, useEffect } from "react";

const App = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const response = await fetch("https://randomuser.me/api/?results=6");

        if (!response.ok) {
          throw new Error("Failed to fetch users");
        }

        const data = await response.json();
        setUsers(data.results);
      } catch (err) {
        setError("Something went wrong while fetching users.");
        console.log(err);
      } finally {
        setLoading(false);
      }
    };

    fetchUsers();
  }, []);

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center text-xl font-semibold">
        Loading users...
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex min-h-screen items-center justify-center text-red-500 text-lg">
        {error}
      </div>
    );
  }

  return (
    <div className="">
      <div className="min-h-screen bg-gray-100 p-8">
        <h1 className="mb-8 text-center text-4xl font-bold text-gray-800">
          Random Users
        </h1>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {users.map((user) => (
            <div
              key={user.login.uuid}
              className="rounded-2xl bg-white p-6 shadow-md transition hover:shadow-xl"
            >
              <div className="flex flex-col items-center">
                <img
                  src={user.picture.large}
                  alt={`${user.name.first} ${user.name.last}`}
                  className="mb-4 h-28 w-28 rounded-full border-4 border-blue-500 object-cover"
                />

                <h2 className="text-xl font-semibold text-gray-800">
                  {user.name.title} {user.name.first} {user.name.last}
                </h2>

                <p className="mt-2 text-sm text-gray-500">
                  Address: {user.location.street.number}{" "}
                  {user.location.street.name}, {user.location.city},{" "}
                  {user.location.state}, {user.location.country},{" "}
                  {user.location.postcode}
                </p>
              </div>

              <div className="mt-6 space-y-2 text-sm text-gray-700">
                <p>
                  <span className="font-semibold">Email:</span> {user.email}
                </p>

                <p>
                  <span className="font-semibold">Phone:</span> {user.phone}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default App;
