import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { Trash2 } from "lucide-react";
import api from "../../api/axios.js";
import { useAuth } from "../../hooks/useAuth.js";
import Input from "../../components/ui/Input.jsx";
import Button from "../../components/ui/Button.jsx";

export default function Profile() {
  const { refreshUser } = useAuth();
  const [profile, setProfile] = useState(null);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [oldPassword, setOldPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [addr, setAddr] = useState({ label: "Home", street: "", city: "", state: "", zip: "", country: "" });
  const [loading, setLoading] = useState(true);

  const load = async () => {
    try {
      const { data } = await api.get("/users/profile");
      if (data.success && data.data) {
        setProfile(data.data);
        setName(data.data.name || "");
        setEmail(data.data.email || "");
      }
    } catch {
      toast.error("Could not load profile");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const saveProfile = async (e) => {
    e.preventDefault();
    try {
      const { data } = await api.put("/users/profile", { name, email });
      if (!data.success) throw new Error(data.message);
      setProfile(data.data);
      await refreshUser();
      toast.success("Profile updated");
    } catch (err) {
      toast.error(err.response?.data?.message || err.message);
    }
  };

  const savePassword = async (e) => {
    e.preventDefault();
    if (newPassword !== confirmPassword) {
      toast.error("Passwords do not match");
      return;
    }
    try {
      const { data } = await api.put("/auth/change-password", { oldPassword, newPassword });
      if (!data.success) throw new Error(data.message);
      setOldPassword("");
      setNewPassword("");
      setConfirmPassword("");
      toast.success(data.message || "Password updated");
    } catch (err) {
      toast.error(err.response?.data?.message || err.message);
    }
  };

  const addAddress = async (e) => {
    e.preventDefault();
    try {
      const { data } = await api.post("/users/address", addr);
      if (!data.success) throw new Error(data.message);
      setProfile(data.data);
      setAddr({ label: "Home", street: "", city: "", state: "", zip: "", country: "" });
      toast.success("Address saved");
    } catch (err) {
      toast.error(err.response?.data?.message || err.message);
    }
  };

  const removeAddress = async (id) => {
    try {
      const { data } = await api.delete(`/users/address/${id}`);
      if (!data.success) throw new Error(data.message);
      setProfile(data.data);
      toast.success("Address removed");
    } catch (err) {
      toast.error(err.response?.data?.message || err.message);
    }
  };

  if (loading || !profile) {
    return <p className="text-sm opacity-70">Loading profile…</p>;
  }

  return (
    <div className="space-y-10">
      <h1 className="font-playfair text-5xl font-semibold">Profile</h1>

      <form onSubmit={saveProfile} className="max-w-xl space-y-4 rounded-2xl border border-[#ccb79d] bg-[#efe0c7] p-6">
        <h2 className="font-playfair text-2xl">Personal Info</h2>
        <Input label="Name" value={name} onChange={(e) => setName(e.target.value)} required />
        <Input label="Email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
        <Button type="submit">Save changes</Button>
      </form>

      <form onSubmit={savePassword} className="max-w-xl space-y-4 rounded-2xl border border-[#ccb79d] bg-[#efe0c7] p-6">
        <h2 className="font-playfair text-2xl">Account Settings</h2>
        <Input
          label="Current password"
          type="password"
          value={oldPassword}
          onChange={(e) => setOldPassword(e.target.value)}
          required
        />
        <Input
          label="New password"
          type="password"
          value={newPassword}
          onChange={(e) => setNewPassword(e.target.value)}
          required
          minLength={6}
        />
        <Input
          label="Confirm new password"
          type="password"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
          required
        />
        <Button type="submit">Update password</Button>
      </form>

      <div className="max-w-xl rounded-2xl border border-[#ccb79d] bg-[#efe0c7] p-6">
        <h2 className="font-playfair text-2xl">My Addresses</h2>
        <ul className="mt-4 space-y-3">
          {(profile.addresses || []).length === 0 && <p className="text-sm opacity-70">No addresses yet.</p>}
          {(profile.addresses || []).map((a) => (
            <li
              key={a._id}
              className="flex items-start justify-between gap-3 rounded-xl border border-[#d9c7ae] bg-[#F3E4C9] p-4"
            >
              <div>
                <p className="text-xs font-semibold uppercase text-[#A98B76]">{a.label}</p>
                <p className="text-sm">{a.street}</p>
                <p className="text-sm opacity-80">
                  {a.city}, {a.state} {a.zip}
                </p>
                <p className="text-sm opacity-80">{a.country}</p>
              </div>
              <button
                type="button"
                className="rounded-lg p-2 text-red-700 hover:bg-red-100/50"
                aria-label="Remove address"
                onClick={() => removeAddress(a._id)}
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </li>
          ))}
        </ul>
      </div>

      <form onSubmit={addAddress} className="max-w-xl space-y-4 rounded-2xl border border-[#ccb79d] bg-[#efe0c7] p-6">
        <h2 className="font-playfair text-2xl">+ Add New Address</h2>
        <Input label="Label" value={addr.label} onChange={(e) => setAddr((x) => ({ ...x, label: e.target.value }))} />
        <Input
          label="Street"
          value={addr.street}
          onChange={(e) => setAddr((x) => ({ ...x, street: e.target.value }))}
          required
        />
        <Input label="City" value={addr.city} onChange={(e) => setAddr((x) => ({ ...x, city: e.target.value }))} required />
        <div className="grid gap-4 sm:grid-cols-2">
          <Input label="State" value={addr.state} onChange={(e) => setAddr((x) => ({ ...x, state: e.target.value }))} />
          <Input label="ZIP" value={addr.zip} onChange={(e) => setAddr((x) => ({ ...x, zip: e.target.value }))} />
        </div>
        <Input label="Country" value={addr.country} onChange={(e) => setAddr((x) => ({ ...x, country: e.target.value }))} />
        <Button type="submit">Add address</Button>
      </form>
    </div>
  );
}
