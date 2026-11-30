import cover1 from '../assets/images/1.jpg';
import cover2 from '../assets/images/2.jpg';
import cover3 from '../assets/images/3.jpg';
import cover4 from '../assets/images/4.jpg';
import cover5 from '../assets/images/5.jpg';
import cover6 from '../assets/images/6.jpg';
import cover7 from '../assets/images/7.jpg';
import cover8 from '../assets/images/8.jpg';

const covers = [cover1, cover2, cover3, cover4, cover5, cover6, cover7, cover8];

// Demo cover from local assets
export function getBookCover(bookId: number): string {
  const index = Math.abs(bookId - 1) % covers.length;
  return covers[index];
}
