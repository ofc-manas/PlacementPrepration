import { useState } from 'react';
import { mockContacts, EmergencyContact } from '../data/mockData';
import { Phone, Plus, Trash2, User, X, Check } from 'lucide-react';

export default function Contacts() {
  const [contacts, setContacts] = useState<EmergencyContact[]>(mockContacts);
  const [showAdd, setShowAdd] = useState(false);
  const [form, setForm] = useState({ name: '', phone: '', relationship: '' });

  function addContact(e: React.FormEvent) {
    e.preventDefault();
    if (!form.name || !form.phone) return;
    const newContact: EmergencyContact = {
      id: `c-${Date.now()}`,
      name: form.name,
      phone: form.phone,
      relationship: form.relationship || 'Other',
    };
    setContacts([...contacts, newContact]);
    setForm({ name: '', phone: '', relationship: '' });
    setShowAdd(false);
  }

  function removeContact(id: string) {
    setContacts(contacts.filter((c) => c.id !== id));
  }

  return (
    <div className="min-h-screen bg-[#0A0F1E]">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-bold text-white">Emergency Contacts</h1>
            <p className="text-slate-400 text-sm mt-1">These people will be notified instantly when you trigger SOS</p>
          </div>
          <button onClick={() => setShowAdd(!showAdd)} className="btn-primary flex items-center gap-2 text-sm">
            <Plus size={16} /> Add Contact
          </button>
        </div>

        {showAdd && (
          <div className="glow-card bg-[#111827] rounded-xl p-6 mb-6 animate-fade-in">
            <h3 className="text-sm font-semibold text-white mb-4">Add New Contact</h3>
            <form onSubmit={addContact} className="space-y-3">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs text-slate-400 mb-1">Name</label>
                  <input type="text" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="input-field" placeholder="Contact name" />
                </div>
                <div>
                  <label className="block text-xs text-slate-400 mb-1">Phone</label>
                  <input type="tel" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className="input-field" placeholder="+91 98765 43210" />
                </div>
              </div>
              <div>
                <label className="block text-xs text-slate-400 mb-1">Relationship</label>
                <select value={form.relationship} onChange={(e) => setForm({ ...form, relationship: e.target.value })} className="input-field">
                  <option value="">Select</option>
                  <option value="Father">Father</option>
                  <option value="Mother">Mother</option>
                  <option value="Brother">Brother</option>
                  <option value="Sister">Sister</option>
                  <option value="Spouse">Spouse</option>
                  <option value="Friend">Friend</option>
                  <option value="Other">Other</option>
                </select>
              </div>
              <div className="flex gap-2">
                <button type="submit" className="btn-primary flex items-center gap-1.5 text-sm">
                  <Check size={14} /> Save
                </button>
                <button type="button" onClick={() => setShowAdd(false)} className="btn-secondary flex items-center gap-1.5 text-sm">
                  <X size={14} /> Cancel
                </button>
              </div>
            </form>
          </div>
        )}

        <div className="space-y-3">
          {contacts.map((contact) => (
            <div key={contact.id} className="glow-card bg-[#111827] rounded-xl p-5 flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-blue-500/15 flex items-center justify-center text-sm font-bold text-blue-400">
                {contact.name.split(' ').map((n) => n[0]).join('')}
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-sm font-semibold text-white">{contact.name}</div>
                <div className="text-xs text-slate-400 flex items-center gap-1 mt-0.5">
                  <Phone size={10} /> {contact.phone}
                </div>
                <div className="text-xs text-slate-500 mt-0.5">{contact.relationship}</div>
              </div>
              <div className="flex items-center gap-2">
                <button className="p-2 bg-emerald-500/10 text-emerald-400 rounded-lg hover:bg-emerald-500/20 transition-colors" title="Call">
                  <Phone size={16} />
                </button>
                <button onClick={() => removeContact(contact.id)} className="p-2 bg-red-500/10 text-red-400 rounded-lg hover:bg-red-500/20 transition-colors" title="Remove">
                  <Trash2 size={16} />
                </button>
              </div>
            </div>
          ))}
        </div>

        {contacts.length === 0 && (
          <div className="text-center py-16">
            <User size={40} className="mx-auto mb-4 text-slate-600" />
            <h3 className="text-lg font-semibold text-slate-400">No Emergency Contacts</h3>
            <p className="text-sm text-slate-500 mt-1">Add contacts who will be notified during emergencies</p>
          </div>
        )}

        <div className="mt-8 p-4 bg-amber-500/5 border border-amber-500/20 rounded-lg">
          <p className="text-sm text-amber-400 font-medium mb-1">Important</p>
          <p className="text-xs text-slate-400">Emergency contacts will receive SMS with your location link when you trigger SOS. Make sure phone numbers are correct with country code.</p>
        </div>
      </div>
    </div>
  );
}
