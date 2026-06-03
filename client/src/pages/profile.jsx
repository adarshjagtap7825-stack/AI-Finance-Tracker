import { useEffect, useState } from "react";
import StatCard from "../components/StatCard";
import RecentTransactions from "../components/RecentTransactions";
import { useFinance } from "../context/FinanceContext";

export default function Profile() {
  const { income, budget, savings, currency } = useFinance();

  const [editing, setEditing] = useState(false);
  const [profile, setProfile] = useState({
    name: "Adarsh Jagtap",
    email: "adarsh@example.com",
    bio: "FinTrack AI user",
  });

  useEffect(() => {
    try {
      const stored = localStorage.getItem("ft_profile");
      if (stored) setProfile(JSON.parse(stored));
    } catch (e) {
      // ignore
    }
  }, []);

  function handleChange(e) {
    const { name, value } = e.target;
    setProfile((p) => ({ ...p, [name]: value }));
  }

  function handleSave(e) {
    e.preventDefault();
    localStorage.setItem("ft_profile", JSON.stringify(profile));
    setEditing(false);
  }

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-4xl font-bold">My Profile</h1>
          <p className="mt-2 text-slate-500">Manage your personal details and preferences.</p>
        </div>
        <div>
          <button
            onClick={() => setEditing((s) => !s)}
            className="bg-blue-600 text-white px-4 py-2 rounded-2xl hover:bg-blue-700"
          >
            {editing ? "Cancel" : "Edit Profile"}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left: Profile Card / Form */}
        <div className="lg:col-span-1">
          <div className="rounded-3xl bg-white border border-slate-200 p-6 shadow-sm">
            <div className="flex items-center gap-4">
              <div className="w-20 h-20 rounded-full bg-slate-100 flex items-center justify-center text-2xl font-bold text-slate-700">
                {profile.name.split(" ").map(n=>n[0]).join("")}
              </div>

              <div>
                <h2 className="text-xl font-semibold text-slate-900">{profile.name}</h2>
                <p className="text-sm text-slate-500">{profile.email}</p>
              </div>
            </div>

            <p className="mt-4 text-slate-600">{profile.bio}</p>

            {editing && (
              <form onSubmit={handleSave} className="mt-4 space-y-3">
                <div>
                  <label className="text-sm text-slate-500">Full name</label>
                  <input name="name" value={profile.name} onChange={handleChange} className="w-full mt-1 p-2 border border-slate-200 rounded-md" />
                </div>

                <div>
                  <label className="text-sm text-slate-500">Email</label>
                  <input name="email" value={profile.email} onChange={handleChange} className="w-full mt-1 p-2 border border-slate-200 rounded-md" />
                </div>

                <div>
                  <label className="text-sm text-slate-500">Bio</label>
                  <textarea name="bio" value={profile.bio} onChange={handleChange} className="w-full mt-1 p-2 border border-slate-200 rounded-md" />
                </div>

                <div className="flex justify-end">
                  <button type="submit" className="bg-green-600 text-white px-4 py-2 rounded-2xl">Save</button>
                </div>
              </form>
            )}
          </div>
        </div>

        {/* Right: Stats + Recent Transactions */}
        <div className="lg:col-span-2 space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <StatCard title="Monthly Income" value={income.toLocaleString()} subtitle="Total monthly income" currency={currency} />
            <StatCard title="Budget" value={budget.toLocaleString()} subtitle="Allocated budget" currency={currency} />
            <StatCard title="Savings" value={savings.toLocaleString()} subtitle="Estimated savings" currency={currency} />
          </div>

          <RecentTransactions />
        </div>
      </div>
    </div>
  );
}
