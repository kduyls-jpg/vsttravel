export interface Hotel {
  id: string;
  name: string;
  location: string;
  district: string;
  city: string;
  rating: number;
  reviews: number;
  pricePerNight: number;
  image: string;
  amenities: string[];
  roomTypes: RoomType[];
  stars?: number;
  lat?: number;
  lng?: number;
  distance?: number;
}

export interface RoomType {
  id: string;
  name: string;
  pricePerNight: number;
  capacity: number;
  amenities: string[];
}

const cities = [
  'Hà Nội',
  'TP.HCM',
  'Đà Nẵng',
  'Nha Trang',
  'Đà Lạt',
  'Phú Quốc',
  'Hội An',
  'Vũng Tàu',
];

const hotelNames = [
  'Mường Thanh Luxury',
  'Vinpearl',
  'Liberty Central',
  'Ana Mandara',
  'Sheraton',
  'InterContinental',
  'Novotel',
  'Pullman',
  'Sofitel',
  'Hilton',
  'Marriott',
  'Hyatt',
];

const amenities = [
  'Wifi miễn phí',
  'Bữa sáng',
  'Hồ bơi',
  'Gym',
  'Spa',
  'Nhà hàng',
  'Bar',
  'Bãi đỗ xe',
  'Dịch vụ phòng 24/7',
  'Trung tâm thể dục',
  'Phòng họp',
  'Giặt ủi',
];

const roomTypes = [
  { name: 'Deluxe', multiplier: 1.0 },
  { name: 'Superior', multiplier: 1.3 },
  { name: 'Suite', multiplier: 1.8 },
  { name: 'Executive', multiplier: 2.2 },
];

function generateHotelImage(index: number): string {
  const hotelImages = [
    'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=600&h=400&fit=crop',
    'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=600&h=400&fit=crop',
    'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=600&h=400&fit=crop',
    'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=600&h=400&fit=crop',
    'https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=600&h=400&fit=crop',
    'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=600&h=400&fit=crop',
  ];
  return hotelImages[index % hotelImages.length];
}

export function generateHotels(city?: string, minPrice?: number, maxPrice?: number, minRating?: number): Hotel[] {
  const hotels: Hotel[] = [];
  const targetCity = city || cities[Math.floor(Math.random() * cities.length)];
  
  for (let i = 0; i < 12; i++) {
    const hotelName = hotelNames[i % hotelNames.length];
    const basePrice = 800000 + Math.floor(Math.random() * 2000000);
    const rating = 3.5 + Math.random() * 1.5;
    const reviews = Math.floor(Math.random() * 2000) + 100;
    
    // Filter by criteria
    if (minPrice && basePrice < minPrice) continue;
    if (maxPrice && basePrice > maxPrice) continue;
    if (minRating && rating < minRating) continue;
    
    const hotelAmenities = amenities
      .sort(() => Math.random() - 0.5)
      .slice(0, 6 + Math.floor(Math.random() * 4));
    
    const hotelRoomTypes: RoomType[] = roomTypes.map((rt, idx) => ({
      id: `room-${i}-${idx}`,
      name: rt.name,
      pricePerNight: Math.floor(basePrice * rt.multiplier / 10000) * 10000,
      capacity: 2 + Math.floor(idx / 2),
      amenities: hotelAmenities.slice(0, 4),
    }));
    
    // Generate stars based on rating
    const stars = rating >= 4.5 ? 5 : rating >= 4 ? 4 : rating >= 3.5 ? 3 : rating >= 3 ? 2 : 1;

    // Generate random lat/lng for distance calculation
    const lat = 10.7 + Math.random() * 0.3; // Around HCM/VN area
    const lng = 106.5 + Math.random() * 0.3;

    hotels.push({
      id: `hotel-${i}`,
      name: `${hotelName} ${targetCity}`,
      location: targetCity,
      district: `Quận ${Math.floor(Math.random() * 10) + 1}`,
      city: targetCity,
      rating: Math.round(rating * 10) / 10,
      reviews,
      pricePerNight: basePrice,
      image: generateHotelImage(i),
      amenities: hotelAmenities,
      roomTypes: hotelRoomTypes,
      stars,
      lat,
      lng,
    });
  }
  
  return hotels;
}

export function getHotelById(id: string): Hotel | undefined {
  const allHotels = generateHotels();
  return allHotels.find(h => h.id === id);
}

export function getCities() {
  return cities;
}

