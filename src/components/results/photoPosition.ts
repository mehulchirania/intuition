/** Vertical crop (object-position y) per photo so faces stay in frame. Default 20%. */
const y: Record<string, number> = {
  "/images/toppers/shaurya-dey.jpg": 40,
  "/images/toppers/rishona-hegde.jpg": 20,
  "/images/toppers/stuti-sarkar.jpg": 20,
  "/images/students/atharv-bhagwat.jpg": 34,
  "/images/students/om-shewale.jpg": 10,
  "/images/students/arham-shah.jpg": 10,
  "/images/students/nisarg-chavda.jpg": 10,
};

export function photoPosition(src: string) {
  return `50% ${y[src] ?? 20}%`;
}
