# Custom Sizing Guide

The ProductCard component supports custom dimensions using pixel values. This allows you to create cards of any size to fit your design needs.

## Available Size Props

| Prop | Type | Description |
|------|------|-------------|
| `width` | `number` | Sets a fixed width in pixels |
| `maxWidth` | `number` | Sets maximum width (card can shrink but not exceed this) |
| `minWidth` | `number` | Sets minimum width (card can grow but not shrink below this) |
| `imageHeight` | `number` | Sets the image container height in pixels |

## Examples

### Fixed Size Card

```jsx
<ProductCard
  image="product.jpg"
  title="Small Product"
  price={99}
  width={250}
  imageHeight={200}
/>
```

This creates a card that is exactly 250px wide with a 200px tall image.

### Responsive Card with Constraints

```jsx
<ProductCard
  image="product.jpg"
  title="Flexible Product"
  price={299}
  minWidth={300}
  maxWidth={500}
  imageHeight={350}
/>
```

This card will:
- Never be smaller than 300px
- Never be larger than 500px
- Have an image height of 350px
- Resize between min and max based on container

### Extra Large Featured Card

```jsx
<ProductCard
  image="featured-product.jpg"
  title="Premium Product"
  price={999}
  maxWidth={600}
  imageHeight={450}
  cardStyle="detailed"
  description="Featured product with extra large display"
/>
```

### Compact Card

```jsx
<ProductCard
  image="accessory.jpg"
  title="Small Accessory"
  price={49}
  width={220}
  imageHeight={180}
  showQuantity={false}
/>
```

## Tips

1. **Use `width` for fixed layouts** where you need exact control
2. **Use `maxWidth` and `minWidth` for responsive designs** that adapt to different screen sizes
3. **Set `imageHeight`** to maintain consistent aspect ratios across multiple cards
4. **Combine with `cardStyle`** for additional preset styling options

## Default Sizes (without custom props)

- **Default style**: max-width 400px, image height 280px
- **Compact style**: max-width 280px, image height 200px
- **Detailed style**: max-width 450px, image height 320px

Custom size props will override these defaults.
