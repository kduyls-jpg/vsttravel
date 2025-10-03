"use client";

import { useState } from "react";
import { MapPin, Utensils, Hotel } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Lightbox } from "@/components/common/Lightbox";

interface POI {
  name: string;
  desc?: string;
  images?: string[];
  key?: string; // For anchor linking
}

interface Food {
  name: string;
  images?: string[];
}

interface HotelInfo {
  name: string;
  images?: string[];
}

interface ItineraryDay {
  title: string;
  pois?: POI[];
  foods?: Food[];
  hotels?: HotelInfo[];
}

interface ItineraryProps {
  itinerary: ItineraryDay[];
}

export default function Itinerary({ itinerary }: ItineraryProps) {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxImages, setLightboxImages] = useState<string[]>([]);
  const [lightboxIndex, setLightboxIndex] = useState(0);
  const [activeDay, setActiveDay] = useState(0);

  const openLightbox = (images: string[], index: number) => {
    setLightboxImages(images);
    setLightboxIndex(index);
    setLightboxOpen(true);
  };

  const scrollToDay = (dayIndex: number) => {
    setActiveDay(dayIndex);
    const element = document.getElementById(`day-${dayIndex}`);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <div className="flex gap-6">
      {/* Left sidebar - Day navigation */}
      <div className="w-48 flex-shrink-0">
        <div className="sticky top-4 space-y-2">
          <h3 className="font-semibold text-sm text-muted-foreground mb-3">Lịch trình</h3>
          {itinerary.map((day, index) => (
            <button
              key={index}
              onClick={() => scrollToDay(index)}
              className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-colors ${
                activeDay === index
                  ? "bg-primary text-primary-foreground font-medium"
                  : "hover:bg-muted"
              }`}
            >
              Ngày {index + 1}
            </button>
          ))}
        </div>
      </div>

      {/* Right content - Day details */}
      <div className="flex-1 space-y-8">
        {itinerary.map((day, dayIndex) => (
          <div key={dayIndex} id={`day-${dayIndex}`} className="scroll-mt-4">
            <div className="border-l-4 border-primary pl-4">
              <h3 className="text-xl font-bold mb-4">
                Ngày {dayIndex + 1} – {day.title}
              </h3>

              {/* POIs */}
              {day.pois && day.pois.length > 0 && (
                <div className="mb-6">
                  <div className="flex items-center gap-2 mb-3">
                    <MapPin className="h-5 w-5 text-primary" />
                    <h4 className="font-semibold">Cảnh điểm</h4>
                  </div>
                  <div className="space-y-4">
                    {day.pois.map((poi, poiIndex) => (
                      <div
                        key={poiIndex}
                        id={poi.key ? `poi-${poi.key}` : undefined}
                        className="bg-muted/50 rounded-lg p-4 scroll-mt-4"
                      >
                        <h5 className="font-medium mb-2">{poi.name}</h5>
                        {poi.desc && <p className="text-sm text-muted-foreground mb-3">{poi.desc}</p>}
                        {poi.images && poi.images.length > 0 && (
                          <div className="grid grid-cols-3 gap-2">
                            {poi.images.slice(0, 3).map((img, imgIndex) => (
                              <button
                                key={imgIndex}
                                onClick={() => openLightbox(poi.images!, imgIndex)}
                                className="relative aspect-video rounded-lg overflow-hidden group cursor-pointer"
                              >
                                <img
                                  src={img}
                                  alt={poi.name}
                                  className="w-full h-full object-cover transition-transform group-hover:scale-105"
                                />
                              </button>
                            ))}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Foods */}
              {day.foods && day.foods.length > 0 && (
                <div className="mb-6">
                  <div className="flex items-center gap-2 mb-3">
                    <Utensils className="h-5 w-5 text-primary" />
                    <h4 className="font-semibold">Món ăn</h4>
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    {day.foods.map((food, foodIndex) => (
                      <div key={foodIndex} className="bg-muted/50 rounded-lg p-3">
                        <p className="font-medium text-sm mb-2">{food.name}</p>
                        {food.images && food.images.length > 0 && (
                          <button
                            onClick={() => openLightbox(food.images!, 0)}
                            className="relative aspect-video rounded-lg overflow-hidden group cursor-pointer w-full"
                          >
                            <img
                              src={food.images[0]}
                              alt={food.name}
                              className="w-full h-full object-cover transition-transform group-hover:scale-105"
                            />
                          </button>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Hotels */}
              {day.hotels && day.hotels.length > 0 && (
                <div className="mb-6">
                  <div className="flex items-center gap-2 mb-3">
                    <Hotel className="h-5 w-5 text-primary" />
                    <h4 className="font-semibold">Khách sạn</h4>
                  </div>
                  <div className="space-y-3">
                    {day.hotels.map((hotel, hotelIndex) => (
                      <div key={hotelIndex} className="bg-muted/50 rounded-lg p-4">
                        <p className="font-medium mb-2">{hotel.name}</p>
                        {hotel.images && hotel.images.length > 0 && (
                          <div className="grid grid-cols-2 gap-2">
                            {hotel.images.slice(0, 2).map((img, imgIndex) => (
                              <button
                                key={imgIndex}
                                onClick={() => openLightbox(hotel.images!, imgIndex)}
                                className="relative aspect-video rounded-lg overflow-hidden group cursor-pointer"
                              >
                                <img
                                  src={img}
                                  alt={hotel.name}
                                  className="w-full h-full object-cover transition-transform group-hover:scale-105"
                                />
                              </button>
                            ))}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Lightbox */}
      {lightboxImages.length > 0 && (
        <Lightbox
          images={lightboxImages}
          initialIndex={lightboxIndex}
          open={lightboxOpen}
          onClose={() => setLightboxOpen(false)}
        />
      )}
    </div>
  );
}

