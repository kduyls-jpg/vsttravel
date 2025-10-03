/**
 * Booking types and utilities
 */

export type MemberType = "adult" | "child";

export interface BookingMember {
  id: string;
  fullName: string;
  dateOfBirth?: string;
  relationship?: string;
  idNumber?: string;
  type: MemberType;
  age?: number;
}

export interface BookingData {
  tourId?: string;
  flightId?: string;
  hotelId?: string;
  departureDate: string;
  returnDate?: string;
  members: BookingMember[];
  totalAmount: number;
  contactInfo?: {
    name: string;
    phone: string;
    email: string;
  };
}

/**
 * Calculate age from date of birth
 */
export function calculateAge(dateOfBirth: string): number {
  const today = new Date();
  const birthDate = new Date(dateOfBirth);
  let age = today.getFullYear() - birthDate.getFullYear();
  const monthDiff = today.getMonth() - birthDate.getMonth();
  
  if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
    age--;
  }
  
  return age;
}

/**
 * Determine member type based on age
 */
export function getMemberType(dateOfBirth: string): MemberType {
  const age = calculateAge(dateOfBirth);
  return age < 12 ? "child" : "adult";
}

/**
 * Parse CSV member list
 * Format: FullName, DOB (YYYY-MM-DD), Type (adult/child), IDNumber
 */
export function parseCSVMembers(csv: string): BookingMember[] {
  const lines = csv.trim().split("\n");
  const members: BookingMember[] = [];

  for (const line of lines) {
    const parts = line.split(",").map((p) => p.trim());
    if (parts.length < 2) continue;

    const [fullName, dob, typeStr, idNumber] = parts;
    const type: MemberType = typeStr?.toLowerCase() === "child" ? "child" : "adult";

    members.push({
      id: Date.now().toString() + Math.random(),
      fullName,
      dateOfBirth: dob,
      type,
      idNumber: idNumber || undefined,
      age: dob ? calculateAge(dob) : undefined,
    });
  }

  return members;
}

/**
 * Parse QR code data from CCCD
 * Format varies, but typically contains: ID|Name|DOB|...
 */
export function parseQRCCCD(qrData: string): Partial<BookingMember> | null {
  try {
    // Common format: ID|Name|DOB|Gender|Address|IssueDate
    const parts = qrData.split("|");
    
    if (parts.length < 3) {
      // Try alternative format
      const jsonMatch = qrData.match(/\{.*\}/);
      if (jsonMatch) {
        const data = JSON.parse(jsonMatch[0]);
        return {
          idNumber: data.id || data.idNumber,
          fullName: data.name || data.fullName,
          dateOfBirth: data.dob || data.dateOfBirth,
        };
      }
      return null;
    }

    const [idNumber, fullName, dateOfBirth] = parts;
    
    return {
      idNumber,
      fullName,
      dateOfBirth,
      type: dateOfBirth ? getMemberType(dateOfBirth) : "adult",
      age: dateOfBirth ? calculateAge(dateOfBirth) : undefined,
    };
  } catch (error) {
    console.error("Failed to parse QR CCCD:", error);
    return null;
  }
}

