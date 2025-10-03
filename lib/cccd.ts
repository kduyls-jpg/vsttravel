/**
 * CCCD utilities - Province mapping and QR parsing
 */

// Province code mapping (3 digits)
export const cccdProvinceMap: Record<string, string> = {
  "001": "Hà Nội",
  "002": "Hà Giang",
  "004": "Cao Bằng",
  "006": "Bắc Kạn",
  "008": "Tuyên Quang",
  "010": "Lào Cai",
  "011": "Điện Biên",
  "012": "Lai Châu",
  "014": "Sơn La",
  "015": "Yên Bái",
  "017": "Hòa Bình",
  "019": "Thái Nguyên",
  "020": "Lạng Sơn",
  "022": "Quảng Ninh",
  "024": "Bắc Giang",
  "025": "Phú Thọ",
  "026": "Vĩnh Phúc",
  "027": "Bắc Ninh",
  "030": "Hải Dương",
  "031": "Hải Phòng",
  "033": "Hưng Yên",
  "034": "Thái Bình",
  "035": "Hà Nam",
  "036": "Nam Định",
  "037": "Ninh Bình",
  "038": "Thanh Hóa",
  "040": "Nghệ An",
  "042": "Hà Tĩnh",
  "044": "Quảng Bình",
  "045": "Quảng Trị",
  "046": "Thừa Thiên Huế",
  "048": "Đà Nẵng",
  "049": "Quảng Nam",
  "051": "Quảng Ngãi",
  "052": "Bình Định",
  "054": "Phú Yên",
  "056": "Khánh Hòa",
  "058": "Ninh Thuận",
  "060": "Bình Thuận",
  "062": "Kon Tum",
  "064": "Gia Lai",
  "066": "Đắk Lắk",
  "067": "Đắk Nông",
  "068": "Lâm Đồng",
  "070": "Bình Phước",
  "072": "Tây Ninh",
  "074": "Bình Dương",
  "075": "Đồng Nai",
  "077": "Bà Rịa - Vũng Tàu",
  "079": "TP. Hồ Chí Minh",
  "080": "Long An",
  "082": "Tiền Giang",
  "083": "Bến Tre",
  "084": "Trà Vinh",
  "086": "Vĩnh Long",
  "087": "Đồng Tháp",
  "089": "An Giang",
  "091": "Kiên Giang",
  "092": "Cần Thơ",
  "093": "Hậu Giang",
  "094": "Sóc Trăng",
  "095": "Bạc Liêu",
  "096": "Cà Mau",
};

/**
 * Get province name from CCCD number
 */
export function provinceFromCCCD(cccd: string): string {
  if (!cccd || cccd.length < 3) return "Không rõ";
  const code = cccd.slice(0, 3);
  return cccdProvinceMap[code] || "Không rõ";
}

/**
 * Parse CCCD QR data
 * Format: ID|Name|DOB|Gender|Address|IssueDate
 */
export interface CCCDData {
  cccd: string;
  fullName: string;
  dob: string; // DD/MM/YYYY
  gender: string;
  address: string;
  issueDate: string; // DD/MM/YYYY
  birthplace: string; // Inferred from CCCD code
}

export function parseCCCDQR(qrText: string): CCCDData | null {
  try {
    const parts = qrText.split("|");
    if (parts.length < 6) return null;

    const cccd = parts[0].trim();
    const fullName = parts[1].trim();
    const dob = parts[2].trim();
    const gender = parts[3].trim();
    const address = parts[4].trim();
    const issueDate = parts[5].trim();

    if (!cccd || !fullName) return null;

    return {
      cccd,
      fullName,
      dob,
      gender: gender === "Nam" ? "Nam" : gender === "Nữ" ? "Nữ" : gender,
      address,
      issueDate,
      birthplace: provinceFromCCCD(cccd),
    };
  } catch (error) {
    return null;
  }
}

/**
 * Batch read result
 */
export interface CCCDBatchResult {
  fileName: string;
  ok: boolean;
  fullName?: string;
  cccd?: string;
  dob?: string;
  gender?: string;
  birthplace?: string;
  issueDate?: string;
  error?: string;
}

/**
 * Normalize date from DD/MM/YYYY to YYYY-MM-DD
 */
export function normalizeDateDDMMYYYY(date: string): string {
  if (!date) return "";
  const parts = date.split("/");
  if (parts.length !== 3) return date;
  const [day, month, year] = parts;
  return `${year}-${month.padStart(2, "0")}-${day.padStart(2, "0")}`;
}

/**
 * Calculate age from DOB (DD/MM/YYYY or YYYY-MM-DD)
 */
export function calculateAge(dob: string): number {
  if (!dob) return 0;
  
  let year: number;
  let month: number;
  let day: number;

  if (dob.includes("/")) {
    // DD/MM/YYYY
    const parts = dob.split("/");
    day = parseInt(parts[0]);
    month = parseInt(parts[1]);
    year = parseInt(parts[2]);
  } else {
    // YYYY-MM-DD
    const parts = dob.split("-");
    year = parseInt(parts[0]);
    month = parseInt(parts[1]);
    day = parseInt(parts[2]);
  }

  const today = new Date();
  let age = today.getFullYear() - year;
  const monthDiff = today.getMonth() + 1 - month;
  
  if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < day)) {
    age--;
  }
  
  return age;
}

/**
 * Determine member type from age
 */
export function getMemberTypeFromAge(age: number): "adult" | "child" {
  return age >= 12 ? "adult" : "child";
}

/**
 * Normalize KYC batch result - ensure correct field mapping
 */
export function normalizeKycResult(raw: any): CCCDBatchResult {
  if (!raw) {
    return {
      fileName: "unknown",
      ok: false,
      error: "Dữ liệu không hợp lệ",
    };
  }

  // If already normalized
  if (raw.fileName && typeof raw.ok === "boolean") {
    return raw;
  }

  // Normalize from raw QR data
  return {
    fileName: raw.fileName || "unknown",
    ok: !!raw.fullName && !!raw.cccd,
    fullName: raw.fullName,
    cccd: raw.cccd,
    dob: raw.dob, // Keep DD/MM/YYYY format for display
    gender: raw.gender === "Nam" ? "Nam" : raw.gender === "Nữ" ? "Nữ" : raw.gender,
    birthplace: raw.birthplace || (raw.cccd ? provinceFromCCCD(raw.cccd) : "Không rõ"),
    issueDate: raw.issueDate,
    error: raw.error,
  };
}

/**
 * Sort batch results by filename (natural order)
 */
export function sortBatchResults(results: CCCDBatchResult[]): CCCDBatchResult[] {
  return [...results].sort((a, b) => {
    return a.fileName.localeCompare(b.fileName, undefined, {
      numeric: true,
      sensitivity: "base",
    });
  });
}
