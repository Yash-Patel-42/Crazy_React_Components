# Moving Grid Gallery

A dynamic React gallery component that displays images in a grid where one cell randomly enlarges to create a focus effect.

## How to Use

1.  **Copy the component:** Copy the `MovingGridGallery.jsx` file into your project's components folder.
2.  **Dependencies:** This component uses `motion` for animations. You will need to install it:
    ```bash
    npm install motion
    ```
3.  **Styling:** The component uses Tailwind CSS classes for layout and styling. Ensure your project is set up with Tailwind CSS.
4.  **Images:** The component currently uses statically imported local images. You **must** replace the import statements at the top of the file with paths to your own images. Update the `coffeeImages` array to use your imported images.
5.  **Import and use:** Import the component into your page.

## Example

```jsx
import React from 'react';
import MovingGridGallery from './MovingGridGallery';

const MyGalleryPage = () => {
  return (
    <div className="flex items-center justify-center w-full h-screen bg-gray-900">
      <MovingGridGallery />
    </div>
  );
};

export default MyGalleryPage;
```

## Customization

*   **Grid Size:** You can adjust the `rows` and `cols` constants in `MovingGridGallery.jsx` to change the grid's dimensions.
*   **Images:** Modify the `coffeeImages` array to include your own image sources.
*   **Animation Speed:** Change the interval duration (in milliseconds) in the `useEffect` hook to control how frequently a new cell is enlarged. The default is `2500`ms.
*   **Styling:** Modify the Tailwind CSS classes within the component's JSX to change the appearance of the grid, borders, and cells.
