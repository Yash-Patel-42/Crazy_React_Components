import { useState, useEffect } from "react";
import { motion } from "motion/react";
import image2 from "../assets/GalleryImages(set-2)/images-from-email-2nd-time (2).webp";
import image5 from "../assets/GalleryImages(set-2)/images-from-email-2nd-time (5).webp";
import image6 from "../assets/GalleryImages(set-2)/images-from-email-2nd-time (6).webp";
import image7 from "../assets/GalleryImages(set-2)/images-from-email-2nd-time (7).webp";
import image8 from "../assets/GalleryImages(set-2)/images-from-email-2nd-time (8).webp";
import image9 from "../assets/GalleryImages(set-1)/images-from-email (1).webp";
import image10 from "../assets/GalleryImages(set-2)/images-from-email-2nd-time (10).webp";
import image11 from "../assets/GalleryImages(set-2)/images-from-email-2nd-time (11).webp";
import image12 from "../assets/GalleryImages(set-2)/images-from-email-2nd-time (12).webp";
import image15 from "../assets/GalleryImages(set-2)/images-from-email-2nd-time (15).webp";
import image16 from "../assets/GalleryImages(set-2)/images-from-email-2nd-time (16).webp";

const generateStaticGrid = (rows, cols) => {
    const gridLayout = [];
    const allCellKeys = [];
    let currentRow = 0;
    let currentColumn = 0;

    const generateValidSpan = (remainingCols, remainingRows) => {
        // possible spans (width, height)
        const options = [
            [1, 1],
            [2, 2],
            [2, 3],
            [3, 2],
        ];

        // filter by what actually fits in remaining grid space
        const validOptions = options.filter(
            ([c, r]) => c <= remainingCols && r <= remainingRows
        );

        // fallback to 1×1 if nothing fits
        if (validOptions.length === 0) return [1, 1];

        // pick random option
        return validOptions[Math.floor(Math.random() * validOptions.length)];
    };

    while (currentRow < rows) {
        let remainingCols = cols - currentColumn;
        let remainingRows = rows - currentRow;

        const [colSpan, rowSpan] = generateValidSpan(
            remainingCols,
            remainingRows
        );

        const cellKey = `${currentRow}-${currentColumn}`;
        allCellKeys.push(cellKey);

        gridLayout.push({
            key: cellKey,
            colSpan,
            rowSpan,
        });

        currentColumn += colSpan;
        if (currentColumn >= cols) {
            currentColumn = 0;
            currentRow++;
        }
    }

    return { gridLayout, allCellKeys };
};

const rows = 4;
const cols = 4;
const { gridLayout, allCellKeys } = generateStaticGrid(rows, cols);

const coffeeImages = [
    image7,
    image2,
    image5,
    image6,
    image8,
    image9,
    image10,
    image11,
    image12,
    image15,
    image16,
];

const MovingGridGallery = () => {
    const [enlargedCellKey, setEnlargedCellKey] = useState(null);

    useEffect(() => {
        const interval = setInterval(() => {
            const randomIndex = Math.floor(Math.random() * allCellKeys.length);
            setEnlargedCellKey(allCellKeys[randomIndex]);
        }, 2500);

        return () => clearInterval(interval);
    }, []);

    const baseGridSize = 9;

    return (
        <div className="flex items-center justify-center overflow-hidden">
            <div
                className="grid gap-0 relative w-[900px] h-[380px] short:h-[370px] md:w-[750px] 
                md:h-[600px] sm:h-[300px]"
                style={{
                    gridTemplateColumns: `repeat(${baseGridSize}, 1fr)`,
                    gridTemplateRows: `repeat(${baseGridSize}, 1fr)`,
                }}>
                {gridLayout.map((cell, i) => {
                    const isEnlarged = cell.key === enlargedCellKey;
                    const enlargedColSpan = isEnlarged ? 7 : cell.colSpan;
                    const enlargedRowSpan = isEnlarged ? 7 : cell.rowSpan;
                    const imgSrc = coffeeImages[i % coffeeImages.length];

                    return (
                        <motion.div
                            key={cell.key}
                            layout
                            transition={{ duration: 1, ease: "linear" }}
                            className={`
                relative flex items-center justify-center
                ${
                    isEnlarged
                        ? "z-20 border-2 border-amber-300 rounded-2xl"
                        : "border-2 border-white rounded-md"
                }
              `}
                            style={{
                                gridColumn: `span ${enlargedColSpan}`,
                                gridRow: `span ${enlargedRowSpan}`,
                            }}
                            animate={{
                                scale: isEnlarged ? 1 : 0.95,
                            }}>
                            <img
                                src={imgSrc}
                                alt="coffee vibes"
                                loading="lazy"
                                className="relative z-10 object-cover w-full h-full rounded-2xl"
                            />
                        </motion.div>
                    );
                })}
            </div>
        </div>
    );
};

export default MovingGridGallery;
