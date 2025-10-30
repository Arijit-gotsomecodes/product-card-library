# Multiple Images Guide

The ProductCard component supports multiple images that automatically change when users select different colors. This creates a dynamic, interactive shopping experience.

## Two Methods

### Method 1: Image Per Color

Add an `image` property to each color option:

```jsx
<ProductCard
  image="https://example.com/default.jpg"
  title="Designer Handbag"
  price={349}
  colors={[
    { 
      color: '#8B4513', 
      label: 'Brown',
      image: 'https://example.com/bag-brown.jpg'
    },
    { 
      color: '#2C2C2C', 
      label: 'Black',
      image: 'https://example.com/bag-black.jpg'
    },
    { 
      color: '#CD853F', 
      label: 'Tan',
      image: 'https://example.com/bag-tan.jpg'
    }
  ]}
  onAddToCart={handleAddToCart}
/>
```

**When to use:** When each color has a completely different product image.

### Method 2: Images Array

Provide an array of images that corresponds to the color order:

```jsx
<ProductCard
  image="https://example.com/default.jpg"
  images={[
    'https://example.com/variant-1.jpg',
    'https://example.com/variant-2.jpg',
    'https://example.com/variant-3.jpg',
    'https://example.com/variant-4.jpg'
  ]}
  title="Leather Wallet"
  price={199}
  colors={[
    { color: '#8B4513', label: 'Brown' },
    { color: '#2C2C2C', label: 'Black' },
    { color: '#654321', label: 'Dark Brown' },
    { color: '#CD853F', label: 'Tan' }
  ]}
  onAddToCart={handleAddToCart}
/>
```

**When to use:** When you want to keep image URLs separate from color definitions, or when managing images from a database/API.

## Image Priority

The component determines which image to display in this order:

1. **Color-specific image** - If the selected color has an `image` property, use it
2. **Images array** - If `images` array is provided, use the image at the selected color index
3. **Default image** - Fall back to the main `image` prop

## Best Practices

### 1. Consistent Dimensions

Ensure all images have the same dimensions or aspect ratio for smooth transitions:

```jsx
// Good - all images are 800x800
images={[
  'product-red-800x800.jpg',
  'product-blue-800x800.jpg',
  'product-green-800x800.jpg'
]}
```

### 2. Image Quality

Use high-quality images that showcase the color variations clearly:

```jsx
colors={[
  { 
    color: '#FF0000', 
    label: 'Red',
    image: 'high-quality-red-product.jpg' // Clear, well-lit photo
  }
]}
```

### 3. Loading Performance

Consider using optimized images or lazy loading for better performance:

```jsx
// Use optimized, compressed images
images={[
  'product-brown-optimized.webp',
  'product-black-optimized.webp'
]}
```

### 4. Fallback Image

Always provide a default image as fallback:

```jsx
<ProductCard
  image="default-product.jpg"  // Fallback if color images fail
  colors={[
    { color: '#000', label: 'Black', image: 'black.jpg' }
  ]}
/>
```

## Complete Example

```jsx
import { ProductCard } from 'product-card-library';

function ProductPage() {
  return (
    <ProductCard
      // Fallback image
      image="https://cdn.shop.com/leather-bag-default.jpg"
      
      // Product details
      title="Premium Leather Bag"
      price={449}
      currency="$"
      description="Handcrafted leather bag available in multiple colors"
      
      // Colors with individual images
      colors={[
        {
          color: '#8B4513',
          label: 'Cognac Brown',
          image: 'https://cdn.shop.com/bag-cognac.jpg'
        },
        {
          color: '#2C2C2C',
          label: 'Midnight Black',
          image: 'https://cdn.shop.com/bag-black.jpg'
        },
        {
          color: '#654321',
          label: 'Dark Chocolate',
          image: 'https://cdn.shop.com/bag-chocolate.jpg'
        },
        {
          color: '#CD853F',
          label: 'Camel Tan',
          image: 'https://cdn.shop.com/bag-tan.jpg'
        }
      ]}
      
      // Size options
      sizes={[
        { value: 'dimensions', label: 'Small (30x20cm)' },
        { value: 'dimensions', label: 'Large (40x30cm)' }
      ]}
      
      // Event handlers
      onAddToCart={(product) => {
        console.log('Added:', product);
        // product.selectedColor will have the image URL
      }}
      onBuyNow={(product) => {
        console.log('Buying:', product);
      }}
    />
  );
}
```

## Dynamic Images from API

When loading images from an API:

```jsx
function ProductCard() {
  const [productData, setProductData] = useState(null);
  
  useEffect(() => {
    fetch('/api/products/123')
      .then(res => res.json())
      .then(data => setProductData(data));
  }, []);
  
  if (!productData) return <div>Loading...</div>;
  
  return (
    <ProductCard
      image={productData.defaultImage}
      title={productData.name}
      price={productData.price}
      colors={productData.variants.map(variant => ({
        color: variant.hexColor,
        label: variant.colorName,
        image: variant.imageUrl  // Dynamic image from API
      }))}
      onAddToCart={handleAddToCart}
    />
  );
}
```

## Smooth Transitions

The component includes CSS transitions for smooth image changes. The default transition is:

```css
.product-card__image {
  transition: opacity 0.3s ease;
}
```

This creates a subtle fade effect when images change.

## Tips

1. **Image optimization**: Use WebP format for better compression
2. **CDN hosting**: Host images on a CDN for faster loading
3. **Responsive images**: Provide different image sizes for different screen sizes
4. **Alt text**: The component uses the `title` prop for alt text automatically
5. **Color accuracy**: Ensure images accurately represent the color shown in the color swatch

## Troubleshooting

### Images not changing?

Check that:
- Color indices match image array indices
- Image URLs are valid and accessible
- The `colors` prop is correctly formatted

### Images loading slowly?

Consider:
- Optimizing image file sizes
- Using a CDN
- Implementing lazy loading
- Preloading critical images
