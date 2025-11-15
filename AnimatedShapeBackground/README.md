# Animated Shape Background

A React component that generates a dynamic background of colorful, randomly moving shapes.

## How to Use

1.  **Copy the component:** Copy the `AnimatedShapeBackground.tsx` file into your project's components folder.
2.  **Dependencies:** This component uses `animejs` for the animation timer. You will need to install it:
    ```bash
    npm install animejs
    ```
3.  **Styling:** The component uses Tailwind CSS classes for styling (e.g., `bg-blue-600`, `absolute`). Ensure your project is set up with Tailwind CSS. You can customize the colors and other properties by modifying the `shapeColors` array and the `generateRandomShape` function within the component.
4.  **Import and use:** Import the component and wrap it around your content.

## Example

```jsx
import React from 'react';
import AnimatedShapeBackground from './AnimatedShapeBackground';

const MyPage = () => {
  return (
    <AnimatedShapeBackground className="h-screen">
      <div className="relative z-10 flex flex-col items-center justify-center h-full">
        <h1 className="text-4xl font-bold text-white">Your Content Here</h1>
        <p className="text-lg text-white">This content is on top of the animated background.</p>
      </div>
    </AnimatedShapeBackground>
  );
};

export default MyPage;
```

## Props

| Prop        | Type     | Description                                                                 | Default |
| ----------- | -------- | --------------------------------------------------------------------------- | ------- |
| `children`  | `ReactNode` | The content to be rendered on top of the background.                        |         |
| `className` | `string` | Optional CSS classes to apply to the container element for custom styling. | `''`    |

## Customization

You can extensively customize the appearance and behavior of the shapes by modifying the source code of `AnimatedShapeBackground.tsx`.

*   **Number of Shapes:** To change the quantity of shapes rendered, modify the `numShapes` variable inside the `useMemo` hook. It's currently set to a random number between 20 and 30.
    ```javascript
    const numShapes = Math.floor(Math.random() * (30 - 20 + 1)) + 20;
    ```

*   **Shape Geometry:** The component generates both standard CSS shapes (circles, ellipses) and complex polygons using `clip-path`.
    *   To add or change the polygon shapes, modify the `clipPaths` array. You can use a tool like [Clippy](https://bennettfeely.com/clippy/) to generate new clip-path values.
    *   The generation logic can be tweaked inside the `generateRandomShape` function, where you can alter the logic for `borderRadius` to create different organic shapes.

*   **Shape Aesthetics:** The `generateRandomShape` function is the primary place to control the visual style of the shapes. You can adjust:
    *   `size`: The min/max size of the shapes.
    *   `opacity`: The transparency of the shapes.
    *   `blur`: The amount of blur applied to each shape.
    *   `shapeColors`: The array of Tailwind CSS background color classes used for the shapes.