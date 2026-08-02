"use client";

import { useState, useEffect } from "react";
import { supabase } from "@/lib/supabase";
import { Trash2, Upload, Save, Pencil, X, Mail, LogOut } from "lucide-react";

export default function AdminPage() {
  const [loggedIn, setLoggedIn] = useState(false);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [activeTab, setActiveTab] = useState("craft");

  const [craftItems, setCraftItems] = useState<any[]>([]);
  const [teamMembers, setTeamMembers] = useState<any[]>([]);
  const [testimonials, setTestimonials] = useState<any[]>([]);
  const [clients, setClients] = useState<any[]>([]);
  const [messages, setMessages] = useState<any[]>([]);
  const [settings, setSettings] = useState<any>({ hero_text: "", email: "", phone: "", address: "", hero_video_url: "" });
  const [editId, setEditId] = useState<string | null>(null);

  const [formData, setFormData] = useState<any>({});

  useEffect(() => {
    const auth = localStorage.getItem("isAdmin");
    if (auth === "true") {
      setLoggedIn(true);
      fetchAllData();
    }
  }, []);

  const fetchAllData = async () => {
    const { data: craft } = await supabase.from("craft_items").select("*").order("created_at", { ascending: false });
    if (craft) setCraftItems(craft);

    const { data: team } = await supabase.from("team_members").select("*").order("created_at", { ascending: false });
    if (team) setTeamMembers(team);

    const { data: testi } = await supabase.from("testimonials").select("*").order("created_at", { ascending: false });
    if (testi) setTestimonials(testi);

    const { data: cli } = await supabase.from("clients").select("*").order("created_at", { ascending: false });
    if (cli) setClients(cli);

    const { data: msg } = await supabase.from("contact_messages").select("*").order("created_at", { ascending: false });
    if (msg) setMessages(msg);

    const { data: sett } = await supabase.from("site_settings").select("*").eq("id", 1).single();
    if (sett) setSettings(sett);
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (username === process.env.NEXT_PUBLIC_ADMIN_USERNAME && password === process.env.NEXT_PUBLIC_ADMIN_PASSWORD) {
      localStorage.setItem("isAdmin", "true");
      setLoggedIn(true);
      fetchAllData();
    } else {
      alert("Wrong credentials");
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("isAdmin");
    setLoggedIn(false);
    setUsername("");
    setPassword("");
    setActiveTab("craft");
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>, field: string, allowedTypes: string[]) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!allowedTypes.includes(file.type)) {
      alert(`Invalid file type. Allowed: ${allowedTypes.join(", ")}`);
      return;
    }

    const fileName = `${Date.now()}-${file.name}`;
    const { error } = await supabase.storage.from("uploads").upload(fileName, file);

    if (error) {
      alert("Upload failed: " + error.message);
    } else {
      const { data: urlData } = supabase.storage.from("uploads").getPublicUrl(fileName);
      setFormData((prev: any) => ({ ...prev, [field]: urlData.publicUrl }));
      alert("Image uploaded!");
    }
  };

  const handleSave = async (table: string) => {
    if (editId) {
      const { error } = await supabase.from(table).update(formData).eq("id", editId);
      if (error) alert("Error: " + error.message);
      else { alert("Updated successfully!"); setEditId(null); setFormData({}); fetchAllData(); }
    } else {
      const { error } = await supabase.from(table).insert([formData]);
      if (error) alert("Error: " + error.message);
      else { alert("Added successfully!"); setFormData({}); fetchAllData(); }
    }
  };

  const handleEdit = (item: any) => {
    setEditId(item.id);
    setFormData(item);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleDelete = async (table: string, id: string) => {
    if (confirm("Are you sure you want to delete this item?")) {
      const { error } = await supabase.from(table).delete().eq("id", id);
      if (error) alert("Error deleting: " + error.message);
      else fetchAllData();
    }
  };

  const handleUpdateSettings = async () => {
    const { error } = await supabase.from("site_settings").upsert({ 
      id: 1, 
      hero_text: settings.hero_text,
      email: settings.email,
      phone: settings.phone,
      address: settings.address,
      hero_video_url: settings.hero_video_url
    });
    if (error) alert("Error: " + error.message);
    else alert("Settings updated successfully!");
  };

  if (!loggedIn) {
    return (
      <div className="min-h-screen bg-zinc-950 flex items-center justify-center text-white">
        <form onSubmit={handleLogin} className="bg-zinc-900 p-8 rounded-xl border border-zinc-800 w-96">
          <h1 className="text-2xl font-bold mb-6 text-center">Admin Login</h1>
          <input type="text" placeholder="Username" className="w-full bg-zinc-800 p-2 rounded mb-4 outline-none" value={username} onChange={(e) => setUsername(e.target.value)} />
          <input type="password" placeholder="Password" className="w-full bg-zinc-800 p-2 rounded mb-6 outline-none" value={password} onChange={(e) => setPassword(e.target.value)} />
          <button type="submit" className="w-full bg-orange-500 py-2 rounded font-bold">Login</button>
        </form>
      </div>
    );
  }

  const inputClass = "w-full bg-zinc-800 p-2 rounded border border-zinc-700 focus:border-orange-500 outline-none mb-3 text-white text-sm";
  const labelClass = "text-xs text-gray-400 mb-1 block uppercase";

  const renderForm = () => {
    if (activeTab === "settings" || activeTab === "messages") return null;

    const fields = {
      craft: [
        { key: "title", label: "Heading Text", type: "text" },
        { key: "description", label: "Description", type: "text" },
        { key: "video_url", label: "YouTube Embed URL", type: "text" },
        { key: "image_src", label: "Thumbnail Image", type: "image", accept: "image/png,image/jpeg" }
      ],
      team: [
        { key: "name", label: "Name", type: "text" },
        { key: "role", label: "Role/Speciality", type: "text" },
        { key: "description", label: "Description", type: "textarea" },
        { key: "src", label: "Profile Image", type: "image", accept: "image/png,image/jpeg" }
      ],
      testimonials: [
        { key: "quote", label: "Quote", type: "textarea" },
        { key: "name", label: "Name", type: "text" },
        { key: "role", label: "Handle (e.g., @name)", type: "text" },
        { key: "avatar", label: "Avatar/Icon", type: "image", accept: "image/png,image/svg+xml" },
        { key: "image_src", label: "Background Image", type: "image", accept: "image/png,image/jpeg" }
      ],
      clients: [
        { key: "name", label: "Brand Name", type: "text" },
        { key: "image_url", label: "Logo (SVG/PNG)", type: "image", accept: "image/svg+xml,image/png" }
      ]
    }[activeTab] ?? [];

    return (
      <div className="bg-zinc-900 p-6 rounded-xl border border-zinc-800 mb-8">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-bold text-orange-400">{editId ? "Edit Existing Item" : "Add New Item"}</h2>
          {editId && (
            <button onClick={() => { setEditId(null); setFormData({}); }} className="text-gray-400 hover:text-white">
              <X className="h-5 w-5" />
            </button>
          )}
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {fields.map((field) => (
            <div key={field.key}>
              <label className={labelClass}>{field.label}</label>
              {field.type === "textarea" ? (
                <textarea className={inputClass} value={formData[field.key] || ""} onChange={(e) => setFormData({...formData, [field.key]: e.target.value})} />
              ) : field.type === "image" ? (
                <div>
                  <input type="text" className={inputClass} placeholder="Image URL or upload below" value={formData[field.key] || ""} onChange={(e) => setFormData({...formData, [field.key]: e.target.value})} />
                  <label className="flex items-center gap-2 cursor-pointer bg-zinc-700 hover:bg-zinc-600 p-2 rounded text-sm justify-center transition-colors">
                    <Upload className="h-4 w-4" /> Upload from Local Machine
                    <input type="file" accept={field.accept} className="hidden" onChange={(e) => handleFileUpload(e, field.key, field.accept?.split(",") ?? [])} />
                  </label>
                </div>
              ) : (
                <input type="text" className={inputClass} value={formData[field.key] || ""} onChange={(e) => setFormData({...formData, [field.key]: e.target.value})} />
              )}
            </div>
          ))}
        </div>

        {activeTab === "craft" && (
          <div className="mt-4 flex items-center gap-2">
            <input 
              type="checkbox" 
              id="is_featured" 
              checked={formData.is_featured || false} 
              onChange={(e) => setFormData({...formData, is_featured: e.target.checked})} 
              className="h-4 w-4 accent-orange-500 cursor-pointer"
            />
            <label htmlFor="is_featured" className="text-sm text-gray-300 cursor-pointer">Feature this item on the Homepage (Max 3)</label>
          </div>
        )}

        <button onClick={() => handleSave(activeTab === "craft" ? "craft_items" : activeTab === "team" ? "team_members" : activeTab === "testimonials" ? "testimonials" : "clients")} className="bg-orange-500 px-4 py-2 rounded font-bold hover:bg-orange-600 flex items-center gap-2 mt-4">
          <Save className="h-4 w-4" /> {editId ? "Update Item" : "Save New Item"}
        </button>
      </div>
    );
  };

  const renderList = () => {
    let items: any[] = [];
    let table = "";
    if (activeTab === "craft") { items = craftItems; table = "craft_items"; }
    if (activeTab === "team") { items = teamMembers; table = "team_members"; }
    if (activeTab === "testimonials") { items = testimonials; table = "testimonials"; }
    if (activeTab === "clients") { items = clients; table = "clients"; }

    return (
      <div className="space-y-4">
        <h2 className="text-xl font-bold mb-4 text-gray-400">Existing Content ({items.length})</h2>
        {items.map((item) => (
          <div key={item.id} className="bg-zinc-900 p-4 rounded-xl border border-zinc-800 flex justify-between items-start gap-4">
            <div className="flex gap-4 flex-1 min-w-0">
              {(item.image_src || item.src || item.avatar || item.image_url) && (
                <img src={item.image_src || item.src || item.avatar || item.image_url} alt="thumb" className="h-20 w-20 rounded-lg object-cover shrink-0 border border-zinc-700 bg-white p-1" />
              )}
              <div className="flex flex-col text-sm min-w-0">
                <h3 className="font-bold text-white text-base truncate">{item.title || item.name}</h3>
                <p className="text-gray-400 line-clamp-2 mb-1">{item.description || item.quote}</p>
                {item.video_url && (
                  <span className="text-orange-400/80 text-xs truncate">YouTube: {item.video_url}</span>
                )}
              </div>
            </div>
            <div className="flex gap-2 shrink-0">
              <button onClick={() => handleEdit(item)} className="p-2 bg-zinc-800 rounded hover:bg-zinc-700 text-blue-400" title="Edit/Replace"><Pencil className="h-4 w-4" /></button>
              <button onClick={() => handleDelete(table, item.id)} className="p-2 bg-zinc-800 rounded hover:bg-zinc-700 text-red-400" title="Delete"><Trash2 className="h-4 w-4" /></button>
            </div>
          </div>
        ))}
      </div>
    );
  };

  const renderMessages = () => {
    return (
      <div className="space-y-4">
        <h2 className="text-xl font-bold mb-4 text-gray-400">Inbox ({messages.length})</h2>
        {messages.length === 0 ? (
          <p className="text-gray-500 text-center py-10">No messages yet.</p>
        ) : (
          messages.map((msg) => (
            <div key={msg.id} className="bg-zinc-900 p-4 rounded-xl border border-zinc-800 flex justify-between items-start gap-4">
              <div className="flex gap-4">
                <div className="bg-orange-500/10 p-3 rounded-lg h-fit">
                  <Mail className="h-5 w-5 text-orange-400" />
                </div>
                <div>
                  <h3 className="font-bold text-white">{msg.name} <span className="text-gray-500 font-normal text-xs">({msg.email})</span></h3>
                  <p className="text-gray-400 text-sm mt-1">{msg.message}</p>
                  <p className="text-gray-600 text-xs mt-2">{new Date(msg.created_at).toLocaleString()}</p>
                </div>
              </div>
              <button onClick={() => handleDelete("contact_messages", msg.id)} className="p-2 bg-zinc-800 rounded hover:bg-zinc-700 text-red-400" title="Delete">
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          ))
        )}
      </div>
    );
  };

  const renderSettings = () => {
    return (
      <div className="bg-zinc-900 p-6 rounded-xl border border-zinc-800 space-y-6">
        <div>
          <h2 className="text-xl font-bold mb-4 text-orange-400">Hero Section</h2>
          <label className={labelClass}>Hero Background Video URL</label>
          <input type="text" className={inputClass} placeholder="https://... (Supabase Storage URL)" value={settings.hero_video_url || ""} onChange={(e) => setSettings({...settings, hero_video_url: e.target.value})} />
          <label className={labelClass}>Hero Text</label>
          <textarea className={inputClass} rows={4} value={settings.hero_text || ""} onChange={(e) => setSettings({...settings, hero_text: e.target.value})} />
        </div>
        
        <div className="border-t border-zinc-800 pt-6">
          <h2 className="text-xl font-bold mb-4 text-orange-400">Contact Info</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className={labelClass}>Email</label>
              <input type="email" className={inputClass} value={settings.email || ""} onChange={(e) => setSettings({...settings, email: e.target.value})} />
            </div>
            <div>
              <label className={labelClass}>Phone</label>
              <input type="text" className={inputClass} value={settings.phone || ""} onChange={(e) => setSettings({...settings, phone: e.target.value})} />
            </div>
            <div>
              <label className={labelClass}>Address</label>
              <input type="text" className={inputClass} value={settings.address || ""} onChange={(e) => setSettings({...settings, address: e.target.value})} />
            </div>
          </div>
        </div>

        <button onClick={handleUpdateSettings} className="bg-orange-500 px-4 py-2 rounded font-bold hover:bg-orange-600 flex items-center gap-2">
          <Save className="h-4 w-4" /> Save Settings
        </button>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-white p-10">
      <div className="max-w-4xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-orange-400">Admin Dashboard</h1>
          <button 
            onClick={handleLogout} 
            className="bg-red-500/20 text-red-400 px-4 py-2 rounded-lg font-medium hover:bg-red-500/30 transition-colors flex items-center gap-2 border border-red-500/30"
          >
            <LogOut className="h-4 w-4" /> Logout
          </button>
        </div>
        
        <div className="flex gap-2 mb-6 border-b border-zinc-800 flex-wrap">
          <button onClick={() => { setActiveTab("craft"); setEditId(null); setFormData({}); }} className={`px-4 py-2 ${activeTab === 'craft' ? 'text-orange-400 border-b-2 border-orange-400' : 'text-gray-400'}`}>Craft Items</button>
          <button onClick={() => { setActiveTab("team"); setEditId(null); setFormData({}); }} className={`px-4 py-2 ${activeTab === 'team' ? 'text-orange-400 border-b-2 border-orange-400' : 'text-gray-400'}`}>Team Members</button>
          <button onClick={() => { setActiveTab("testimonials"); setEditId(null); setFormData({}); }} className={`px-4 py-2 ${activeTab === 'testimonials' ? 'text-orange-400 border-b-2 border-orange-400' : 'text-gray-400'}`}>Testimonials</button>
          <button onClick={() => { setActiveTab("clients"); setEditId(null); setFormData({}); }} className={`px-4 py-2 ${activeTab === 'clients' ? 'text-orange-400 border-b-2 border-orange-400' : 'text-gray-400'}`}>Clients</button>
          <button onClick={() => setActiveTab("messages")} className={`px-4 py-2 ${activeTab === 'messages' ? 'text-orange-400 border-b-2 border-orange-400' : 'text-gray-400'}`}>Messages</button>
          <button onClick={() => setActiveTab("settings")} className={`px-4 py-2 ${activeTab === 'settings' ? 'text-orange-400 border-b-2 border-orange-400' : 'text-gray-400'}`}>Settings</button>
        </div>

        {activeTab === "messages" ? (
          renderMessages()
        ) : activeTab === "settings" ? (
          renderSettings()
        ) : (
          <>
            {renderForm()}
            {renderList()}
          </>
        )}
      </div>
    </div>
  );
}