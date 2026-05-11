import { useState } from "react";
import { Phone, Mail, MapPin, Clock, ChevronLeft, ChevronRight } from "lucide-react";

interface Venue {
  id: string;
  name: string;
  address: string;
  phone: string;
  mapUrl: string;
  mapEmbed: string;
}

const venues: Venue[] = [
  {
    id: "sandton",
    name: "Sandton Training Centre",
    address: "123 Rivonia Road, Sandton, Johannesburg, 2196",
    phone: "+27 11 234 5678",
    mapUrl: "https://maps.google.com/?q=Sandton,Johannesburg",
    mapEmbed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14329.735408773426!2d28.0436195!3d-26.1076419!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x1e950c68f0406a51%3A0x238ac9d9b1d34041!2sSandton%2C%20Johannesburg!5e0!3m2!1sen!2sza!4v1234567890",
  },
  {
    id: "soweto",
    name: "Soweto Community Centre",
    address: "456 Vilakazi Street, Orlando West, Soweto, 1804",
    phone: "+27 11 345 6789",
    mapUrl: "https://maps.google.com/?q=Soweto,Johannesburg",
    mapEmbed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d57379.89374486895!2d27.8566616!3d-26.2485481!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x1e959c4f5c2fb0b7%3A0x9d7cfba9d500e5d5!2sSoweto%2C%20Johannesburg!5e0!3m2!1sen!2sza!4v1234567890",
  },
  {
    id: "alexandra",
    name: "Alexandra Skills Hub",
    address: "789 London Road, Alexandra, Johannesburg, 2090",
    phone: "+27 11 456 7890",
    mapUrl: "https://maps.google.com/?q=Alexandra,Johannesburg",
    mapEmbed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14326.538595816474!2d28.0878632!3d-26.1007536!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x1e957315c5b72a35%3A0x7a82162ca863ef1e!2sAlexandra%2C%20Johannesburg!5e0!3m2!1sen!2sza!4v1234567890",
  },
];

export function Contact() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const currentVenue = venues[currentIndex];

  const handlePrevious = () => {
    setCurrentIndex((prev) => (prev === 0 ? venues.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev === venues.length - 1 ? 0 : prev + 1));
  };

  return (
    <div className="h-[calc(100vh-140px)] flex flex-col">
      {/* Header */}
      <div className="px-4 py-4 bg-white border-b">
        <h2 className="text-xl font-bold text-slate-800 mb-1">
          Contact Us
        </h2>
        <p className="text-xs text-slate-600">
          Swipe to view locations • {venues.length} venues available
        </p>
      </div>

      {/* General Contact Info */}
      <div className="bg-gradient-to-br from-emerald-700 to-teal-600 px-4 py-4">
        <div className="grid grid-cols-2 gap-2">
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-3">
            <div className="flex items-center gap-2 mb-1">
              <Phone className="size-4 text-white" />
              <p className="text-xs text-emerald-100 font-semibold">General</p>
            </div>
            <p className="text-white text-xs">+27 11 123 4567</p>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-3">
            <div className="flex items-center gap-2 mb-1">
              <Clock className="size-4 text-white" />
              <p className="text-xs text-emerald-100 font-semibold">Hours</p>
            </div>
            <p className="text-white text-xs">Mon-Fri: 8am-5pm</p>
          </div>
        </div>
        <div className="bg-white/10 backdrop-blur-sm rounded-lg p-3 mt-2">
          <div className="flex items-center gap-2 mb-1">
            <Mail className="size-4 text-white" />
            <p className="text-xs text-emerald-100 font-semibold">Email</p>
          </div>
          <p className="text-white text-xs break-all">info@empoweringthenation.co.za</p>
        </div>
      </div>

      {/* Venue Carousel */}
      <div className="flex-1 relative bg-slate-50">
        <div className="h-full px-4 py-6">
          <div className="bg-white rounded-2xl shadow-xl overflow-hidden h-full flex flex-col">
            {/* Venue Header */}
            <div className="bg-gradient-to-r from-emerald-600 to-teal-500 px-6 py-4">
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-xl font-bold text-white">{currentVenue.name}</h3>
                <div className="bg-white/20 backdrop-blur-sm px-3 py-1 rounded-full">
                  <p className="text-white text-xs font-semibold">
                    {currentIndex + 1} / {venues.length}
                  </p>
                </div>
              </div>
            </div>

            {/* Venue Details */}
            <div className="flex-1 p-4 overflow-y-auto">
              <div className="space-y-4 mb-4">
                <div className="bg-emerald-50 rounded-xl p-4">
                  <div className="flex items-start gap-3">
                    <MapPin className="size-5 text-emerald-700 flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="text-xs font-semibold text-slate-600 mb-1">Address</p>
                      <p className="text-sm text-slate-800 leading-relaxed">{currentVenue.address}</p>
                    </div>
                  </div>
                </div>

                <div className="bg-emerald-50 rounded-xl p-4">
                  <div className="flex items-start gap-3">
                    <Phone className="size-5 text-emerald-700 flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="text-xs font-semibold text-slate-600 mb-1">Phone</p>
                      <p className="text-sm text-slate-800">{currentVenue.phone}</p>
                    </div>
                  </div>
                </div>

                <div className="bg-emerald-50 rounded-xl p-4">
                  <div className="flex items-start gap-3">
                    <Clock className="size-5 text-emerald-700 flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="text-xs font-semibold text-slate-600 mb-1">Operating Hours</p>
                      <p className="text-sm text-slate-800">Mon-Fri: 8am-5pm</p>
                      <p className="text-sm text-slate-800">Sat: 9am-1pm</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Map */}
              <div className="h-56 rounded-xl overflow-hidden shadow-lg mb-4">
                <iframe
                  src={currentVenue.mapEmbed}
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title={`Map of ${currentVenue.name}`}
                />
              </div>

              <a
                href={currentVenue.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="block w-full bg-emerald-700 text-white text-center px-4 py-3 rounded-xl font-semibold text-sm active:scale-95 transition-transform"
              >
                Get Directions to {currentVenue.name}
              </a>
            </div>
          </div>
        </div>

        {/* Navigation Arrows */}
        <button
          onClick={handlePrevious}
          className="absolute left-6 top-1/2 -translate-y-1/2 z-10 bg-white/90 backdrop-blur-sm text-emerald-700 rounded-full p-3 shadow-lg active:scale-95 transition-transform"
          aria-label="Previous venue"
        >
          <ChevronLeft className="size-6" />
        </button>
        <button
          onClick={handleNext}
          className="absolute right-6 top-1/2 -translate-y-1/2 z-10 bg-white/90 backdrop-blur-sm text-emerald-700 rounded-full p-3 shadow-lg active:scale-95 transition-transform"
          aria-label="Next venue"
        >
          <ChevronRight className="size-6" />
        </button>

        {/* Dots Indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-2">
          {venues.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentIndex(index)}
              className={`h-2 rounded-full transition-all ${
                index === currentIndex ? "w-8 bg-emerald-700" : "w-2 bg-slate-300"
              }`}
              aria-label={`Go to venue ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}