import type { FlightInfo } from './types';

const airlines = [
  { name: 'Vietnam Airlines', code: 'VN' },
  { name: 'VietJet Air', code: 'VJ' },
  { name: 'Bamboo Airways', code: 'QH' },
  { name: 'Vietravel Airlines', code: 'VU' },
];

const airports = [
  { code: 'SGN', city: 'TP.HCM', name: 'Tân Sơn Nhất' },
  { code: 'HAN', city: 'Hà Nội', name: 'Nội Bài' },
  { code: 'DAD', city: 'Đà Nẵng', name: 'Đà Nẵng' },
  { code: 'CXR', city: 'Nha Trang', name: 'Cam Ranh' },
  { code: 'DLI', city: 'Đà Lạt', name: 'Liên Khương' },
  { code: 'PQC', city: 'Phú Quốc', name: 'Phú Quốc' },
  { code: 'VCA', city: 'Cần Thơ', name: 'Trà Nóc' },
  { code: 'HPH', city: 'Hải Phòng', name: 'Cát Bi' },
];

function generateFlightNumber(airlineCode: string): string {
  const num = Math.floor(Math.random() * 9000) + 1000;
  return `${airlineCode}${num}`;
}

function generateTime(baseHour: number): string {
  const hour = baseHour + Math.floor(Math.random() * 3);
  const minute = Math.floor(Math.random() * 60);
  return `${hour.toString().padStart(2, '0')}:${minute.toString().padStart(2, '0')}`;
}

function calculateDuration(from: string, to: string): string {
  // Simple duration calculation based on distance
  const distances: Record<string, number> = {
    'SGN-HAN': 130,
    'HAN-SGN': 130,
    'SGN-DAD': 75,
    'DAD-SGN': 75,
    'SGN-CXR': 60,
    'CXR-SGN': 60,
    'SGN-DLI': 50,
    'DLI-SGN': 50,
    'SGN-PQC': 55,
    'PQC-SGN': 55,
    'HAN-DAD': 80,
    'DAD-HAN': 80,
  };
  
  const key = `${from}-${to}`;
  const minutes = distances[key] || 90;
  const hours = Math.floor(minutes / 60);
  const mins = minutes % 60;
  
  return `${hours}h ${mins}m`;
}

function calculatePrice(from: string, to: string, airline: string): number {
  const basePrice = 1000000;
  const distance = calculateDuration(from, to);
  const hours = parseInt(distance.split('h')[0]);
  
  let price = basePrice + (hours * 500000);
  
  // Airline multiplier
  if (airline.includes('Vietnam Airlines')) price *= 1.3;
  else if (airline.includes('Bamboo')) price *= 1.2;
  else if (airline.includes('VietJet')) price *= 0.9;
  
  // Add some randomness
  price += Math.floor(Math.random() * 500000) - 250000;
  
  return Math.max(500000, Math.floor(price / 10000) * 10000);
}

export function generateFlights(from: string, to: string, date: string, count = 6): FlightInfo[] {
  const flights: FlightInfo[] = [];
  
  for (let i = 0; i < count; i++) {
    const airline = airlines[Math.floor(Math.random() * airlines.length)];
    const baseHour = 6 + (i * 3);
    const departureTime = generateTime(baseHour);
    const duration = calculateDuration(from, to);
    const hours = parseInt(duration.split('h')[0]);
    const mins = parseInt(duration.split(' ')[1].replace('m', ''));
    
    // Calculate arrival time
    const [depHour, depMin] = departureTime.split(':').map(Number);
    let arrHour = depHour + hours;
    let arrMin = depMin + mins;
    
    if (arrMin >= 60) {
      arrHour += 1;
      arrMin -= 60;
    }
    
    const arrivalTime = `${arrHour.toString().padStart(2, '0')}:${arrMin.toString().padStart(2, '0')}`;
    
    flights.push({
      id: `${airline.code}${Date.now()}${i}`,
      airline: airline.name,
      flightNumber: generateFlightNumber(airline.code),
      departureTime,
      arrivalTime,
      duration,
      price: calculatePrice(from, to, airline.name),
    });
  }
  
  return flights.sort((a, b) => a.departureTime.localeCompare(b.departureTime));
}

export function getAirports() {
  return airports;
}

export function getAirportByCode(code: string) {
  return airports.find(a => a.code === code);
}

