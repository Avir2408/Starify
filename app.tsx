import React, { createContext, useContext, useMemo, useReducer, useState } from 'react';
import {
  Search, MapPin, Star, Music, Mic, User, Ticket,
  Heart, CheckCircle, X, CreditCard, Clock,
  Trash2, ShieldCheck, Lock, Users, Instagram, Twitter
} from 'lucide-react';

const CATEGORIES = [
  { id: 'all', label: 'All', icon: null },
  { id: 'musician', label: 'Musicians', icon: Music },
  { id: 'comedian', label: 'Comedians', icon: Mic },
  { id: 'dj', label: 'DJs', icon: Music },
  { id: 'magician', label: 'Magicians', icon: Star },
];

const INITIAL_STATE = {
  mode: 'organizer',
  isAdmin: false,
  artists: [
    {
      id: 1,
      name: 'Aria V',
      category: 'musician',
      type: 'Pop Singer',
      rating: 4.9,
      reviews: 128,
      price: 5000,
      image: 'https://images.unsplash.com/photo-1516280440614-6697288d5d38?auto=format&fit=crop&q=80&w=1000',
      location: 'New York, NY',
      description: 'Chart-topping indie pop sensation with 5+ years touring experience.',
      availability: ['Fri', 'Sat', 'Sun'],
      verified: true,
      featured: true
    },
    {
      id: 2,
      name: 'The Laugh Factory',
      category: 'comedian',
      type: 'Stand-up Troupe',
      rating: 4.7,
      reviews: 85,
      price: 3500,
      image: 'https://images.unsplash.com/photo-1525926477800-7a3be580c436?auto=format&fit=crop&q=80&w=1000',
      location: 'Chicago, IL',
      description: 'Award-winning comedy trio specializing in corporate events.',
      availability: ['Thu', 'Fri', 'Sat'],
      verified: true,
      featured: false
    },
    {
      id: 3,
      name: 'DJ Krowd',
      category: 'dj',
      type: 'House & Techno',
      rating: 4.95,
      reviews: 342,
      price: 2500,
      image: 'https://images.unsplash.com/photo-1571266028243-371695039790?auto=format&fit=crop&q=80&w=1000',
      location: 'Los Angeles, CA',
      description: 'Resident DJ at top clubs. Bringing deep house vibes to luxury events.',
      availability: ['Fri', 'Sat'],
      verified: true,
      featured: true
    }
  ],
  events: [
    {
      id: 101,
      title: 'Summer Solstice Festival',
      organizer: 'City Vibes Inc.',
      date: '2025-06-21',
      time: '16:00',
      location: 'Central Park, NY',
      price: 120,
      image: 'https://images.unsplash.com/photo-1459749411177-287ce3274392?auto=format&fit=crop&q=80&w=1000',
      category: 'musician',
      description: 'The biggest open-air music festival featuring 20+ indie artists.',
      capacity: 5000,
      soldTickets: 3200
    },
    {
      id: 102,
      title: 'Comedy Night Live',
      organizer: 'Giggle Hut',
      date: '2025-05-15',
      time: '20:00',
      location: 'The Basement, Chicago',
      price: 45,
      image: 'https://images.unsplash.com/photo-1585699324551-f6c309eedeca?auto=format&fit=crop&q=80&w=1000',
      category: 'comedian',
      description: 'An evening of non-stop laughter with 5 headline comedians.',
      capacity: 300,
      soldTickets: 245
    }
  ]
};

const AppContext = createContext(null);

function appReducer(state, action) {
  switch (action.type) {
    case 'SET_MODE':
      return { ...state, mode: action.payload };
    case 'TOGGLE_ADMIN':
      return { ...state, isAdmin: action.payload };
    case 'ADD_ARTIST':
      return { ...state, artists: [...state.artists, action.payload] };
    case 'ADD_EVENT':
      return { ...state, events: [...state.events, action.payload] };
    case 'DELETE_ARTIST':
      return { ...state, artists: state.artists.filter(a => a.id !== action.payload) };
    case 'DELETE_EVENT':
      return { ...state, events: state.events.filter(e => e.id !== action.payload) };
    default:
      return state;
  }
}

function AppProvider({ children }) {
  const [state, dispatch] = useReducer(appReducer, INITIAL_STATE);
  const value = useMemo(() => ({ state, dispatch }), [state]);
  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

function useAppContext() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useAppContext must be used within AppProvider');
  return ctx;
}

function Navbar() {
  const { state, dispatch } = useAppContext();
  const { mode, isAdmin } = state;
  const [showAdminModal, setShowAdminModal] = useState(false);

  return (
    <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur-lg border-b border-gray-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-to-br from-indigo-600 to-purple-600 rounded-xl flex items-center justify-center text-white font-bold text-xl shadow-lg">
            S
          </div>
          <div>
            <span className="font-bold text-xl tracking-tight text-gray-900">Starify</span>
            <p className="text-xs text-gray-500 hidden sm:block">Book. Perform. Connect.</p>
          </div>
        </div>
        
        <div className="flex bg-gray-100 p-1 rounded-full shadow-inner">
          <button 
            onClick={() => dispatch({ type: 'SET_MODE', payload: 'organizer' })}
            className={`px-5 py-2 text-sm font-semibold rounded-full transition-all ${
              mode === 'organizer' ? 'bg-white text-indigo-600 shadow-md' : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            <Music size={16} className="inline mr-1.5" />
            Book Talent
          </button>
          <button 
            onClick={() => dispatch({ type: 'SET_MODE', payload: 'attendee' })}
            className={`px-5 py-2 text-sm font-semibold rounded-full transition-all ${
              mode === 'attendee' ? 'bg-white text-indigo-600 shadow-md' : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            <Ticket size={16} className="inline mr-1.5" />
            Buy Tickets
          </button>
        </div>

        <div className="flex items-center gap-3">
          <button 
            onClick={() => setShowAdminModal(true)}
            className={`flex items-center gap-1.5 text-xs px-3 py-2 rounded-lg border transition-all ${
              isAdmin 
                ? 'bg-red-50 border-red-300 text-red-700 font-bold shadow-sm' 
                : 'bg-gray-50 border-gray-300 text-gray-500 hover:border-gray-400'
            }`}
          >
            {isAdmin ? <ShieldCheck size={14} /> : <Lock size={14} />}
            Admin
          </button>

          <button className="w-9 h-9 rounded-full bg-gradient-to-br from-indigo-100 to-purple-100 flex items-center justify-center text-indigo-600 hover:shadow-md transition-all">
            <User size={18} />
          </button>
        </div>
      </div>
      {showAdminModal && <AdminModal onClose={() => setShowAdminModal(false)} />}
    </nav>
  );
}

function AdminModal({ onClose }) {
  const { dispatch } = useAppContext();
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleUnlock = () => {
    if (password === 'admin') {
      dispatch({ type: 'TOGGLE_ADMIN', payload: true });
      onClose();
    } else {
      setError('Incorrect password. Try "admin"');
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
      <div className="bg-white rounded-2xl p-6 w-full max-w-sm shadow-2xl">
        <div className="flex justify-between items-center mb-4">
          <h3 className="font-bold text-lg">Admin Access</h3>
          <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-full transition-all">
            <X size={18} />
          </button>
        </div>
        <p className="text-sm text-gray-600 mb-4">Enter password to enable admin features</p>
        <input 
          type="password"
          value={password} 
          onChange={e => setPassword(e.target.value)}
          onKeyPress={e => e.key === 'Enter' && handleUnlock()}
          className="w-full p-3 border-2 border-gray-200 rounded-xl mb-2 focus:border-indigo-500 outline-none transition-all" 
          placeholder="Password (hint: admin)" 
        />
        {error && <div className="text-red-500 text-sm mb-3">{error}</div>}
        <div className="flex gap-2">
          <button onClick={handleUnlock} className="flex-1 bg-black text-white py-3 rounded-xl font-bold hover:bg-gray-800 transition-all">
            Unlock
          </button>
          <button onClick={onClose} className="flex-1 bg-gray-100 py-3 rounded-xl font-bold hover:bg-gray-200 transition-all">
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
}

function Hero() {
  const { state } = useAppContext();
  const { mode } = state;

  return (
    <div className="relative bg-gradient-to-br from-gray-900 via-indigo-900 to-purple-900 text-white py-20 px-6 overflow-hidden">
      <div className="absolute inset-0 opacity-30">
        <img 
          src={mode === 'organizer' 
            ? "https://images.unsplash.com/photo-1501281668745-f7f57925c3b4?auto=format&fit=crop&q=80&w=1000" 
            : "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&q=80&w=1000"
          }
          alt="Hero" 
          className="w-full h-full object-cover"
        />
      </div>
      <div className="absolute inset-0 bg-gradient-to-br from-indigo-900/90 via-purple-900/80 to-transparent" />
      
      <div className="absolute top-20 left-10 w-20 h-20 bg-indigo-500/20 rounded-full blur-2xl" />
      <div className="absolute bottom-20 right-10 w-32 h-32 bg-purple-500/20 rounded-full blur-3xl" />
      
      <div className="relative max-w-6xl mx-auto z-10">
        <div className="max-w-2xl">
          <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
            {mode === 'organizer' 
              ? "Book Exceptional Talent for Any Event" 
              : "Discover Unforgettable Live Experiences"}
          </h1>
        </div>
      </div>
    </div>
  );
}

function CategoryPills({ selected, onSelect }) {
  return (
    <div className="flex gap-3 overflow-x-auto pb-2">
      {CATEGORIES.map((cat) => {
        const Icon = cat.icon;
        return (
          <button
            key={cat.id}
            onClick={() => onSelect(cat.id)}
            className={`flex items-center gap-2 px-6 py-3 rounded-xl whitespace-nowrap transition-all font-medium ${
              selected === cat.id 
                ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-lg scale-105' 
                : 'bg-white text-gray-700 border-2 border-gray-200 hover:border-indigo-300 hover:shadow-md'
            }`}
          >
            {Icon && <Icon size={18} />}
            <span>{cat.label}</span>
          </button>
        );
      })}
    </div>
  );
}

function ArtistCard({ artist }) {
  const { state, dispatch } = useAppContext();
  const { isAdmin } = state;
  const [liked, setLiked] = useState(false);
  const [showBooking, setShowBooking] = useState(false);

  const handleDelete = (e) => {
    e.stopPropagation();
    dispatch({ type: 'DELETE_ARTIST', payload: artist.id });
  };

  return (
    <>
      <div className="group bg-white rounded-2xl overflow-hidden border border-gray-200 hover:border-indigo-300 shadow-md hover:shadow-2xl transition-all duration-300 flex flex-col h-full">
        <div className="relative h-56 overflow-hidden">
          <img 
            src={artist.image} 
            alt={artist.name} 
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" 
          />
          
          <div className="absolute top-3 right-3 flex flex-col gap-2">
            {artist.featured && (
              <span className="bg-yellow-500 text-white text-xs font-bold px-2 py-1 rounded-md flex items-center gap-1 shadow-lg">
                <Star size={12} className="fill-white" /> Featured
              </span>
            )}
            {artist.verified && (
              <span className="bg-blue-500 text-white text-xs font-bold px-2 py-1 rounded-md flex items-center gap-1 shadow-lg">
                <CheckCircle size={12} /> Verified
              </span>
            )}
          </div>

          <div className="absolute top-3 left-3 bg-white/95 backdrop-blur-sm px-2.5 py-1.5 rounded-lg flex items-center gap-1.5 shadow-lg">
            <Star size={14} className="fill-yellow-400 text-yellow-400" />
            <span className="font-bold text-sm">{artist.rating}</span>
            <span className="text-xs text-gray-500">({artist.reviews})</span>
          </div>
          
          <button 
            onClick={(e) => {
              e.stopPropagation();
              setLiked(!liked);
            }}
            className="absolute bottom-3 right-3 bg-white/90 backdrop-blur-sm p-2.5 rounded-full hover:bg-white transition-all shadow-lg"
          >
            <Heart size={18} className={liked ? 'fill-red-500 text-red-500' : 'text-gray-600'} />
          </button>
        </div>

        <div className="p-5 flex-1 flex flex-col">
          {isAdmin && (
            <button 
              onClick={handleDelete}
              className="w-full mb-3 bg-red-600 text-white p-2 rounded-lg hover:bg-red-700 transition-all shadow-md flex items-center justify-center gap-2 font-bold"
            >
              <Trash2 size={16} />
              Delete Artist
            </button>
          )}
          
          <div className="flex justify-between items-start mb-3">
            <div className="flex-1">
              <h3 className="font-bold text-xl text-gray-900 mb-1 leading-tight">{artist.name}</h3>
              <p className="text-sm text-indigo-600 font-semibold">{artist.type}</p>
            </div>
            <div className="text-right">
              <span className="block font-bold text-2xl text-gray-900">${artist.price.toLocaleString()}</span>
              <span className="text-xs text-gray-500">starting at</span>
            </div>
          </div>
          
          <div className="flex items-center gap-1.5 text-gray-500 text-sm mb-4">
            <MapPin size={14} />
            {artist.location}
          </div>
          
          <p className="text-gray-600 text-sm line-clamp-2 mb-5 flex-1 leading-relaxed">
            {artist.description}
          </p>
          
          <div className="flex gap-2 mb-4">
            {artist.availability.map(day => (
              <span key={day} className="text-xs bg-indigo-50 text-indigo-700 px-2 py-1 rounded-md font-medium">
                {day}
              </span>
            ))}
          </div>
          
          <button 
            onClick={() => setShowBooking(true)}
            className="w-full mt-auto bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-3.5 rounded-xl font-bold hover:shadow-xl transition-all transform hover:scale-102"
          >
            Book Now
          </button>
        </div>
      </div>
      {showBooking && <BookingModal artist={artist} onClose={() => setShowBooking(false)} />}
    </>
  );
}

function EventCard({ event }) {
  const { state, dispatch } = useAppContext();
  const { isAdmin } = state;
  const [liked, setLiked] = useState(false);
  const [showTicket, setShowTicket] = useState(false);
  const soldPercentage = (event.soldTickets / event.capacity) * 100;
  const isAlmostSold = soldPercentage >= 80;

  const handleDelete = (e) => {
    e.stopPropagation();
    dispatch({ type: 'DELETE_EVENT', payload: event.id });
  };

  return (
    <>
      <div className="group bg-white rounded-2xl overflow-hidden border border-gray-200 hover:border-indigo-300 shadow-md hover:shadow-2xl transition-all duration-300 flex flex-col h-full">
        <div className="relative h-56">
          <img 
            src={event.image} 
            alt={event.title} 
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
          />
          
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />
          
          <div className="absolute bottom-0 left-0 right-0 p-4">
            <h3 className="text-white font-bold text-xl mb-1 line-clamp-2">{event.title}</h3>
            <p className="text-gray-300 text-sm">{event.organizer}</p>
          </div>
          
          <div className="absolute top-3 right-3 bg-white text-gray-900 font-bold px-3 py-1.5 rounded-lg shadow-xl">
            ${event.price}
          </div>

          {isAlmostSold && (
            <div className="absolute top-3 left-3 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded-md">
              {soldPercentage >= 95 ? 'Almost Sold Out!' : 'Selling Fast!'}
            </div>
          )}
          
          <button 
            onClick={(e) => {
              e.stopPropagation();
              setLiked(!liked);
            }}
            className="absolute bottom-3 right-3 bg-white/90 backdrop-blur-sm p-2 rounded-full hover:bg-white transition-all shadow-lg z-10"
          >
            <Heart size={16} className={liked ? 'fill-red-500 text-red-500' : 'text-gray-600'} />
          </button>
        </div>
        
        <div className="p-5 flex-1 flex flex-col">
          {isAdmin && (
            <button 
              onClick={handleDelete}
              className="w-full mb-3 bg-red-600 text-white p-2 rounded-lg hover:bg-red-700 transition-all shadow-md flex items-center justify-center gap-2 font-bold"
            >
              <Trash2 size={16} />
              Delete Event
            </button>
          )}
          
          <div className="flex items-start gap-4 mb-4">
            <div className="text-center border-2 border-indigo-200 rounded-xl p-3 min-w-70 bg-indigo-50">
              <span className="block text-xs text-indigo-700 font-bold uppercase tracking-wide">
                {new Date(event.date).toLocaleString('default', { month: 'short' })}
              </span>
              <span className="block text-2xl font-bold text-gray-900 mt-1">
                {new Date(event.date).getDate()}
              </span>
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-1.5 text-gray-600 text-sm mb-2">
                <Clock size={14} /> {event.time}
              </div>
              <div className="flex items-center gap-1.5 text-gray-600 text-sm mb-3">
                <MapPin size={14} /> {event.location}
              </div>
              <div className="flex items-center gap-1.5 text-gray-600 text-sm">
                <Users size={14} /> {event.soldTickets.toLocaleString()} / {event.capacity.toLocaleString()}
              </div>
            </div>
          </div>

          <div className="mb-4">
            <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
              <div 
                className={`h-full transition-all ${isAlmostSold ? 'bg-red-500' : 'bg-indigo-600'}`}
                style={{ width: `${soldPercentage}%` }}
              />
            </div>
          </div>
          
          <button 
            onClick={() => setShowTicket(true)}
            className="w-full mt-auto border-2 border-indigo-600 text-indigo-600 py-3 rounded-xl font-bold hover:bg-indigo-600 hover:text-white transition-all flex items-center justify-center gap-2 group"
          >
            <Ticket size={18} className="group-hover:rotate-12 transition-transform" />
            Get Tickets
          </button>
        </div>
      </div>
      {showTicket && <TicketModal event={event} onClose={() => setShowTicket(false)} />}
    </>
  );
}

function BookingModal({ artist, onClose }) {
  const [date, setDate] = useState('');
  const [eventType, setEventType] = useState('Corporate Event');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = () => {
    if (date && eventType && message) {
      setSubmitted(true);
      setTimeout(() => {
        onClose();
        setSubmitted(false);
      }, 2000);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
      <div className="bg-white rounded-3xl max-w-md w-full overflow-hidden shadow-2xl max-h-90vh flex flex-col">
        <div className="relative h-40 flex-shrink-0">
          <img src={artist.image} className="w-full h-full object-cover" alt="" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
          <button onClick={onClose} className="absolute top-4 right-4 bg-black/50 hover:bg-black text-white p-2 rounded-full backdrop-blur-md transition-all">
            <X size={18} />
          </button>
        </div>

        <div className="p-6 flex-1 overflow-y-auto">
          {submitted ? (
            <div className="flex flex-col items-center justify-center h-full">
              <CheckCircle size={48} className="text-green-500 mb-4" />
              <h3 className="text-xl font-bold text-gray-900 mb-2">Booking Request Sent</h3>
              <p className="text-gray-600 text-center">We will connect you with {artist.name} shortly.</p>
            </div>
          ) : (
            <>
              <div className="mb-6">
                <h2 className="text-3xl font-bold text-gray-900 mb-2">{artist.name}</h2>
                <p className="text-indigo-600 font-semibold">{artist.type} • {artist.location}</p>
              </div>

              <div className="space-y-5">
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">Event Date</label>
                  <input 
                    type="date" 
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full p-4 border-2 border-gray-200 rounded-xl focus:border-indigo-500 outline-none transition-all" 
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">Event Type</label>
                  <select 
                    value={eventType}
                    onChange={(e) => setEventType(e.target.value)}
                    className="w-full p-4 border-2 border-gray-200 rounded-xl focus:border-indigo-500 outline-none bg-white transition-all"
                  >
                    <option>Corporate Event</option>
                    <option>Wedding</option>
                    <option>Private Party</option>
                    <option>Festival</option>
                    <option>Club Performance</option>
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">Message</label>
                  <textarea 
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell us about your event..."
                    rows={4}
                    className="w-full p-4 border-2 border-gray-200 rounded-xl focus:border-indigo-500 outline-none transition-all resize-none"
                  />
                </div>
              </div>

              <div className="mt-8 flex gap-3">
                <button 
                  onClick={handleSubmit}
                  className="flex-1 bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-3 rounded-xl font-bold hover:shadow-lg transition-all"
                >
                  Send Request
                </button>
                <button 
                  onClick={onClose}
                  className="flex-1 bg-gray-100 text-gray-900 py-3 rounded-xl font-bold hover:bg-gray-200 transition-all"
                >
                  Cancel
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

function TicketModal({ event, onClose }) {
  const [quantity, setQuantity] = useState(1);
  const [submitted, setSubmitted] = useState(false);
  const totalPrice = event.price * quantity;

  const handlePurchase = () => {
    setSubmitted(true);
    setTimeout(() => {
      onClose();
      setSubmitted(false);
    }, 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
      <div className="bg-white rounded-3xl max-w-md w-full overflow-hidden shadow-2xl">
        <div className="relative h-40 flex-shrink-0">
          <img src={event.image} className="w-full h-full object-cover" alt="" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
          <button onClick={onClose} className="absolute top-4 right-4 bg-black/50 hover:bg-black text-white p-2 rounded-full backdrop-blur-md transition-all">
            <X size={18} />
          </button>
        </div>

        <div className="p-6">
          {submitted ? (
            <div className="flex flex-col items-center justify-center py-8">
              <CheckCircle size={48} className="text-green-500 mb-4" />
              <h3 className="text-xl font-bold text-gray-900 mb-2">Purchase Confirmed</h3>
              <p className="text-gray-600 text-center">Check your email for tickets.</p>
            </div>
          ) : (
            <>
              <div className="mb-6">
                <h2 className="text-2xl font-bold text-gray-900 mb-2">{event.title}</h2>
                <p className="text-gray-600">{event.organizer}</p>
              </div>

              <div className="space-y-4 mb-6">
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">Date and Time</label>
                  <div className="p-4 bg-indigo-50 rounded-xl">
                    <p className="text-gray-900 font-semibold">{new Date(event.date).toLocaleDateString()} at {event.time}</p>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">Location</label>
                  <div className="p-4 bg-indigo-50 rounded-xl flex items-center gap-2">
                    <MapPin size={16} className="text-indigo-600" />
                    <p className="text-gray-900 font-semibold">{event.location}</p>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">Number of Tickets</label>
                  <div className="flex items-center gap-4">
                    <button 
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="w-10 h-10 rounded-lg bg-gray-200 hover:bg-gray-300 transition-all"
                    >
                      −
                    </button>
                    <span className="text-2xl font-bold">{quantity}</span>
                    <button 
                      onClick={() => setQuantity(quantity + 1)}
                      className="w-10 h-10 rounded-lg bg-gray-200 hover:bg-gray-300 transition-all"
                    >
                      +
                    </button>
                  </div>
                </div>
              </div>

              <div className="border-t pt-4 mb-6">
                <div className="flex justify-between mb-2">
                  <span className="text-gray-600">${event.price} x {quantity}</span>
                  <span className="font-bold">${totalPrice}</span>
                </div>
              </div>

              <div className="flex gap-3">
                <button 
                  onClick={handlePurchase}
                  className="flex-1 bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-3 rounded-xl font-bold hover:shadow-lg transition-all flex items-center justify-center gap-2"
                >
                  <CreditCard size={18} />
                  Buy Tickets
                </button>
                <button 
                  onClick={onClose}
                  className="flex-1 bg-gray-100 text-gray-900 py-3 rounded-xl font-bold hover:bg-gray-200 transition-all"
                >
                  Cancel
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

function App() {
  const { state } = useAppContext();
  const [selectedCategory, setSelectedCategory] = useState('all');

  const filteredArtists = selectedCategory === 'all' 
    ? state.artists 
    : state.artists.filter(a => a.category === selectedCategory);

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <Hero />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {state.mode === 'organizer' ? (
          <>
            <div className="mb-8">
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Browse Talent</h2>
              <CategoryPills selected={selectedCategory} onSelect={setSelectedCategory} />
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredArtists.map(artist => (
                <ArtistCard key={artist.id} artist={artist} />
              ))}
            </div>
          </>
        ) : (
          <>
            <div className="mb-8">
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Upcoming Events</h2>
              <CategoryPills selected={selectedCategory} onSelect={setSelectedCategory} />
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {state.events.map(event => (
                <EventCard key={event.id} event={event} />
              ))}
            </div>
          </>
        )}
      </div>

      <footer className="bg-gray-900 text-white py-12 mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 bg-gradient-to-br from-indigo-600 to-purple-600 rounded-lg flex items-center justify-center font-bold text-sm">S</div>
                <span className="font-bold text-lg">Starify</span>
              </div>
              <p className="text-gray-400 text-sm">Book exceptional talent for any event.</p>
            </div>
            <div>
              <h4 className="font-bold mb-3">For Organizers</h4>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li><a href="#" className="hover:text-white">Browse Artists</a></li>
                <li><a href="#" className="hover:text-white">Pricing</a></li>
                <li><a href="#" className="hover:text-white">Blog</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-3">For Attendees</h4>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li><a href="#" className="hover:text-white">Find Events</a></li>
                <li><a href="#" className="hover:text-white">My Tickets</a></li>
                <li><a href="#" className="hover:text-white">Support</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-3">Connect</h4>
              <div className="flex gap-3">
                <a href="#" className="hover:text-indigo-400"><Instagram size={18} /></a>
                <a href="#" className="hover:text-indigo-400"><Twitter size={18} /></a>
              </div>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-8 text-center text-gray-400 text-sm">
            <p>Copyright 2025 Starify. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default function StarifyApp() {
  return (
    <AppProvider>
      <App />
    </AppProvider>
  );
}