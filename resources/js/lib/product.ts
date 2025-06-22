export function getAvgRating(product: any) {
  if (typeof product.reviews_avg_rating === 'number') return product.reviews_avg_rating;
  if (
    product.reviews_avg_rating &&
    typeof product.reviews_avg_rating === 'object' &&
    typeof product.reviews_avg_rating.value === 'number'
  ) {
    return product.reviews_avg_rating.value;
  }
  return 0;
}
