export interface Property {
  id: string;
  title: string;
  location: string;
  price: string;
  sqFt: string;
  beds: number;
  baths: number;
  image: string;
  category: 'Buy' | 'Rent' | 'Sold';
}
