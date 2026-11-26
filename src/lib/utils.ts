export function cn(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(" ");
}

export function formatAddressLines(address: {
  line1: string;
  line2: string;
  line3: string;
}): string[] {
  return [address.line1, address.line2, address.line3];
}
