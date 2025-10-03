/**
 * Payment utilities
 */

/**
 * Generate transfer content for order payment
 */
export function transferContentFor(orderId: string, userId: string): string {
  return `VST-${orderId}-${userId}`;
}

/**
 * Parse transfer content to extract order ID and user ID
 */
export function parseTransferContent(content: string): { orderId: string; userId: string } | null {
  const match = content.match(/^VST-(.+)-(.+)$/);
  if (!match) return null;
  return {
    orderId: match[1],
    userId: match[2],
  };
}

/**
 * Validate transfer content format
 */
export function isValidTransferContent(content: string): boolean {
  return /^VST-.+-.+$/.test(content);
}

