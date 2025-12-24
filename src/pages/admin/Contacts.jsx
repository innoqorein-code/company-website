import { useState, useEffect } from 'react';
import { getAdminAuthAxios } from '../../utils/auth';
import {
  MagnifyingGlassIcon,
  EnvelopeIcon,
  PhoneIcon,
  UserIcon,
  EyeIcon,
  CheckCircleIcon,
  ArchiveBoxIcon
} from '@heroicons/react/24/outline';

function Contacts() {
  const [contacts, setContacts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    status: '',
    search: ''
  });
  const [selectedContact, setSelectedContact] = useState(null);

  useEffect(() => {
    fetchContacts();
  }, [filters.status]);

  const fetchContacts = async () => {
    try {
      const axios = getAdminAuthAxios();
      const params = new URLSearchParams();
      if (filters.status) params.append('status', filters.status);
      if (filters.search) params.append('search', filters.search);
      
      const response = await axios.get(`/admin/contacts?${params.toString()}`);
      if (response.data.success) {
        setContacts(response.data.data || []);
      }
    } catch (error) {
      console.error('Error fetching contacts:', error);
    } finally {
      setLoading(false);
    }
  };

  const updateStatus = async (id, newStatus) => {
    try {
      const axios = getAdminAuthAxios();
      await axios.patch(`/admin/contacts/${id}/status`, { status: newStatus });
      fetchContacts();
      if (selectedContact?._id === id) {
        setSelectedContact({ ...selectedContact, status: newStatus });
      }
    } catch (error) {
      console.error('Error updating status:', error);
      alert('Error updating contact status');
    }
  };

  const filteredContacts = contacts.filter(contact => {
    if (!filters.search) return true;
    const search = filters.search.toLowerCase();
    return (
      contact.name.toLowerCase().includes(search) ||
      contact.email.toLowerCase().includes(search) ||
      contact.message.toLowerCase().includes(search) ||
      (contact.service && contact.service.toLowerCase().includes(search))
    );
  });

  const statusColors = {
    New: 'bg-blue-500/20 text-blue-400 border-blue-500/30',
    Read: 'bg-gray-500/20 text-gray-400 border-gray-500/30',
    Replied: 'bg-teal-500/20 text-teal-400 border-teal-500/30',
    Archived: 'bg-purple-500/20 text-purple-400 border-purple-500/30'
  };

  if (loading) {
    return <div className="text-gray-400">Loading contacts...</div>;
  }

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-white mb-2">Contact Messages</h1>
        <p className="text-gray-400">Manage contact form submissions</p>
      </div>

      {/* Filters */}
      <div className="card-premium mb-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-semibold text-gray-300 mb-2">
              Filter by Status
            </label>
            <select
              value={filters.status}
              onChange={(e) => setFilters({ ...filters, status: e.target.value })}
              className="w-full px-4 py-2 bg-primary-800 border border-primary-700 rounded-lg text-gray-100 focus:ring-2 focus:ring-accent-500 focus:border-accent-500 outline-none"
            >
              <option value="">All Status</option>
              <option value="New">New</option>
              <option value="Read">Read</option>
              <option value="Replied">Replied</option>
              <option value="Archived">Archived</option>
            </select>
          </div>
          <div className="md:col-span-2">
            <label className="block text-sm font-semibold text-gray-300 mb-2">
              Search
            </label>
            <div className="relative">
              <MagnifyingGlassIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              <input
                type="text"
                value={filters.search}
                onChange={(e) => setFilters({ ...filters, search: e.target.value })}
                placeholder="Search by name, email, or message..."
                className="w-full pl-10 pr-4 py-2 bg-primary-800 border border-primary-700 rounded-lg text-gray-100 focus:ring-2 focus:ring-accent-500 focus:border-accent-500 outline-none"
              />
            </div>
          </div>
        </div>
      </div>

      {filteredContacts.length === 0 ? (
        <div className="card-premium text-center py-12">
          <EnvelopeIcon className="h-16 w-16 text-gray-600 mx-auto mb-4" />
          <p className="text-gray-400">No contact messages found</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Contact List */}
          <div className="space-y-4">
            {filteredContacts.map((contact) => (
              <div
                key={contact._id}
                className={`bg-primary-800 border rounded-lg p-4 cursor-pointer transition-all ${
                  selectedContact?._id === contact._id
                    ? 'border-accent-500 bg-accent-500/10'
                    : 'border-primary-700 hover:border-accent-500/50'
                }`}
                onClick={() => setSelectedContact(contact)}
              >
                <div className="flex items-start justify-between mb-2">
                  <div className="flex-1">
                    <h3 className="text-lg font-bold text-white mb-1">{contact.name}</h3>
                    <p className="text-sm text-gray-400 flex items-center gap-1">
                      <EnvelopeIcon className="h-4 w-4" />
                      {contact.email}
                    </p>
                  </div>
                  <span className={`px-3 py-1 rounded-full text-xs font-semibold border ${statusColors[contact.status]}`}>
                    {contact.status}
                  </span>
                </div>
                <p className="text-gray-300 text-sm line-clamp-2 mb-2">{contact.message}</p>
                <div className="flex items-center justify-between text-xs text-gray-400">
                  <span>{new Date(contact.createdAt).toLocaleDateString('en-US', {
                    year: 'numeric',
                    month: 'short',
                    day: 'numeric',
                    hour: '2-digit',
                    minute: '2-digit'
                  })}</span>
                  {contact.service && (
                    <span className="px-2 py-1 bg-primary-700 rounded">Service: {contact.service}</span>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Contact Detail */}
          {selectedContact && (
            <div className="card-premium">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-white">Contact Details</h2>
                <button
                  onClick={() => setSelectedContact(null)}
                  className="text-gray-400 hover:text-white"
                >
                  ✕
                </button>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-400 mb-1">Name</label>
                  <div className="flex items-center gap-2">
                    <UserIcon className="h-5 w-5 text-teal-400" />
                    <p className="text-white font-semibold">{selectedContact.name}</p>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-400 mb-1">Email</label>
                  <div className="flex items-center gap-2">
                    <EnvelopeIcon className="h-5 w-5 text-teal-400" />
                    <a
                      href={`mailto:${selectedContact.email}`}
                      className="text-teal-400 hover:text-teal-300"
                    >
                      {selectedContact.email}
                    </a>
                  </div>
                </div>

                {selectedContact.phone && (
                  <div>
                    <label className="block text-sm font-semibold text-gray-400 mb-1">Phone</label>
                    <div className="flex items-center gap-2">
                      <PhoneIcon className="h-5 w-5 text-teal-400" />
                      <a
                        href={`tel:${selectedContact.phone}`}
                        className="text-teal-400 hover:text-teal-300"
                      >
                        {selectedContact.phone}
                      </a>
                    </div>
                  </div>
                )}

                {selectedContact.service && (
                  <div>
                    <label className="block text-sm font-semibold text-gray-400 mb-1">Service</label>
                    <p className="text-white">{selectedContact.service}</p>
                  </div>
                )}

                <div>
                  <label className="block text-sm font-semibold text-gray-400 mb-1">Message</label>
                  <div className="bg-primary-900 rounded-lg p-4">
                    <p className="text-gray-200 leading-relaxed whitespace-pre-wrap">{selectedContact.message}</p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2 text-sm">
                  <div>
                    <label className="block text-sm font-semibold text-gray-400 mb-1">Submitted</label>
                    <p className="text-gray-300">
                      {new Date(selectedContact.createdAt).toLocaleDateString('en-US', {
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric',
                        hour: '2-digit',
                        minute: '2-digit'
                      })}
                    </p>
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-400 mb-1">Status</label>
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold border inline-block ${statusColors[selectedContact.status]}`}>
                      {selectedContact.status}
                    </span>
                  </div>
                </div>

                <div className="pt-4 border-t border-primary-700">
                  <label className="block text-sm font-semibold text-gray-300 mb-2">Update Status:</label>
                  <div className="flex flex-wrap gap-2">
                    {['New', 'Read', 'Replied', 'Archived'].map((status) => (
                      <button
                        key={status}
                        onClick={() => updateStatus(selectedContact._id, status)}
                        className={`px-4 py-2 rounded-lg text-sm font-semibold transition-colors ${
                          selectedContact.status === status
                            ? statusColors[status]
                            : 'bg-primary-700 text-gray-300 hover:bg-primary-600'
                        }`}
                      >
                        {status === 'New' && <EyeIcon className="h-4 w-4 inline-block mr-1" />}
                        {status === 'Read' && <CheckCircleIcon className="h-4 w-4 inline-block mr-1" />}
                        {status === 'Archived' && <ArchiveBoxIcon className="h-4 w-4 inline-block mr-1" />}
                        {status}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default Contacts;

