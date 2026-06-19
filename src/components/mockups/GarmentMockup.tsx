import React from "react";
import { GarmentType, ArtKey } from "@/lib/types";
import { MARKS_MAP } from "./marks";

interface GarmentMockupProps {
  type: GarmentType;
  art: ArtKey;
  garmentColor: string;
  inkColor: string;
  className?: string;
}

export const GarmentMockup: React.FC<GarmentMockupProps> = ({
  type,
  art,
  garmentColor,
  inkColor,
  className = "",
}) => {
  const ArtComponent = MARKS_MAP[art];

  // Common wrapper that renders the flat garment style
  const renderGarment = () => {
    switch (type) {
      case "tee":
        return (
          <svg
            viewBox="0 0 200 200"
            className="w-full h-full drop-shadow-md"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            {/* T-Shirt Silhouette */}
            <path
              d="M100 24 
                 C116 24, 128 30, 138 34 
                 L174 50 
                 L158 84 
                 L142 78 
                 L142 174 
                 L58 174 
                 L58 78 
                 L42 84 
                 L26 50 
                 L62 34 
                 C72 30, 84 24, 100 24 Z"
              fill={garmentColor}
              stroke="rgba(0,0,0,0.12)"
              strokeWidth="2"
            />
            {/* Neck Collar Detail */}
            <path
              d="M62 34 C72 40, 84 44, 100 44 C116 44, 128 40, 138 34"
              stroke="rgba(0,0,0,0.15)"
              strokeWidth="3.5"
              strokeLinecap="round"
            />
            {/* Sleeves Fold/Stitch details */}
            <line x1="26" y1="50" x2="42" y2="84" stroke="rgba(0,0,0,0.08)" strokeWidth="1.5" />
            <line x1="174" y1="50" x2="158" y2="84" stroke="rgba(0,0,0,0.08)" strokeWidth="1.5" />
            {/* Artwork Placement - Chest (Explicit dimensions) */}
            {ArtComponent && (
              <g transform="translate(76, 64)" style={{ color: inkColor }}>
                <ArtComponent width="48" height="48" />
              </g>
            )}
          </svg>
        );

      case "hoodie":
        return (
          <svg
            viewBox="0 0 200 200"
            className="w-full h-full drop-shadow-md"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            {/* Hoodie Silhouette */}
            <path
              d="M72 42
                 C72 20, 128 20, 128 42
                 C128 44, 142 48, 148 52
                 L178 72
                 L160 102
                 L144 94
                 L144 170
                 C144 173, 141 176, 138 176
                 L62 176
                 C59 176, 56 173, 56 170
                 L56 94
                 L40 102
                 L22 72
                 C28 48, 72 44, 72 42 Z"
              fill={garmentColor}
              stroke="rgba(0,0,0,0.12)"
              strokeWidth="2"
            />
            {/* Hood Drawstrings / Inner Hood */}
            <path
              d="M74 44 C84 52, 116 52, 126 44"
              stroke="rgba(0,0,0,0.2)"
              strokeWidth="3"
            />
            <path
              d="M94 48 L94 72 M106 48 L106 72"
              stroke="rgba(0,0,0,0.15)"
              strokeWidth="2"
              strokeLinecap="round"
            />
            {/* Kangaroo Pocket */}
            <path
              d="M72 120 L128 120 L122 156 L78 156 Z"
              fill="rgba(0,0,0,0.06)"
              stroke="rgba(0,0,0,0.12)"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path d="M72 120 L78 138 L78 156 M128 120 L122 138 L122 156" stroke="rgba(0,0,0,0.08)" strokeWidth="1" />
            {/* Ribbed Bottom Cuff */}
            <path
              d="M56 166 L144 166"
              stroke="rgba(0,0,0,0.15)"
              strokeWidth="2"
            />
            {/* Artwork Placement - Chest (Explicit dimensions) */}
            {ArtComponent && (
              <g transform="translate(80, 72)" style={{ color: inkColor }}>
                <ArtComponent width="40" height="40" />
              </g>
            )}
          </svg>
        );

      case "cap":
        return (
          <svg
            viewBox="0 0 200 200"
            className="w-full h-full drop-shadow-md"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            {/* Cap Crown */}
            <path
              d="M48 120
                 C48 54, 152 54, 152 120 Z"
              fill={garmentColor}
              stroke="rgba(0,0,0,0.12)"
              strokeWidth="2"
            />
            {/* Cap Brim */}
            <path
              d="M36 120 
                 Q100 148 164 120 
                 L156 120 
                 Q100 136 44 120 Z"
              fill={garmentColor}
              filter="brightness(0.88)"
              stroke="rgba(0,0,0,0.15)"
              strokeWidth="1.5"
            />
            {/* Cap Seams / Panels */}
            <path d="M100 60 Q100 90 100 120" stroke="rgba(0,0,0,0.1)" strokeWidth="1.5" />
            <path d="M100 60 Q72 88 48 120" stroke="rgba(0,0,0,0.06)" strokeWidth="1.5" />
            <path d="M100 60 Q128 88 152 120" stroke="rgba(0,0,0,0.06)" strokeWidth="1.5" />
            {/* Button on Top */}
            <circle cx="100" cy="59" r="6" fill={garmentColor} stroke="rgba(0,0,0,0.15)" strokeWidth="1" />
            {/* Artwork Placement - Crown (Explicit dimensions) */}
            {ArtComponent && (
              <g transform="translate(82, 74)" style={{ color: inkColor }}>
                <ArtComponent width="36" height="36" />
              </g>
            )}
          </svg>
        );

      case "tote":
        return (
          <svg
            viewBox="0 0 200 200"
            className="w-full h-full drop-shadow-md"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            {/* Tote Handles */}
            <path
              d="M72 70 C72 24, 90 24, 90 70"
              stroke={garmentColor}
              strokeWidth="6.5"
              strokeLinecap="round"
              filter="brightness(0.9)"
            />
            <path
              d="M110 70 C110 24, 128 24, 128 70"
              stroke={garmentColor}
              strokeWidth="6.5"
              strokeLinecap="round"
              filter="brightness(0.9)"
            />
            {/* Tote Bag Body */}
            <path
              d="M56 70 L144 70 L138 174 L62 174 Z"
              fill={garmentColor}
              stroke="rgba(0,0,0,0.12)"
              strokeWidth="2"
            />
            {/* Top Lip Stitch Line */}
            <line x1="56" y1="76" x2="144" y2="76" stroke="rgba(0,0,0,0.12)" strokeWidth="1.5" strokeDasharray="3 2" />
            {/* Side wrinkles/depth lines */}
            <path d="M62 174 L66 100" stroke="rgba(0,0,0,0.05)" strokeWidth="1" />
            <path d="M138 174 L134 100" stroke="rgba(0,0,0,0.05)" strokeWidth="1" />
            {/* Artwork Placement - Bag Face (Explicit dimensions) */}
            {ArtComponent && (
              <g transform="translate(72, 90)" style={{ color: inkColor }}>
                <ArtComponent width="56" height="56" />
              </g>
            )}
          </svg>
        );

      case "beanie":
        return (
          <svg
            viewBox="0 0 200 200"
            className="w-full h-full drop-shadow-md"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            {/* Beanie Crown */}
            <path
              d="M52 130
                 C52 64, 148 64, 148 130 Z"
              fill={garmentColor}
              stroke="rgba(0,0,0,0.12)"
              strokeWidth="2"
            />
            {/* Folded Cuff */}
            <rect
              x="46"
              y="120"
              width="108"
              height="34"
              rx="4"
              fill={garmentColor}
              filter="brightness(0.92)"
              stroke="rgba(0,0,0,0.12)"
              strokeWidth="2"
            />
            {/* Vertical Knit Ribbing lines (subtle) */}
            <path
              d="M62 68 Q100 84 100 120 M78 63 Q100 80 100 120 M122 63 Q100 80 100 120 M138 68 Q100 84 100 120"
              stroke="rgba(0,0,0,0.04)"
              strokeWidth="2.5"
            />
            {/* Woven Label for Monogram on Beanie Cuff (Explicit dimensions) */}
            <g transform="translate(86, 126)">
              {/* Rectangular fabric label */}
              <rect x="0" y="0" width="28" height="22" rx="1.5" fill="#E6D8BB" stroke="#15293B" strokeWidth="1" />
              {/* Custom Monogram placed inside label */}
              {ArtComponent && (
                <g transform="translate(5, 2)" style={{ color: "#15293B" }}>
                  <ArtComponent width="18" height="18" />
                </g>
              )}
            </g>
          </svg>
        );

      case "sticker":
        return (
          <svg
            viewBox="0 0 200 200"
            className="w-full h-full drop-shadow-sm"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            {/* Rounded Sheet Backing (Sticker border) */}
            <rect
              x="40"
              y="40"
              width="120"
              height="120"
              rx="20"
              fill={garmentColor}
              stroke="#E6D8BB"
              strokeWidth="3"
            />
            {/* Die cut dashed peel line */}
            <rect
              x="36"
              y="36"
              width="128"
              height="128"
              rx="24"
              stroke="rgba(0,0,0,0.1)"
              strokeWidth="1.5"
              strokeDasharray="4 3"
            />
            {/* Artwork Placement - Sticker Center (Explicit dimensions) */}
            {ArtComponent && (
              <g transform="translate(64, 64)" style={{ color: inkColor }}>
                <ArtComponent width="72" height="72" />
              </g>
            )}
          </svg>
        );

      default:
        return null;
    }
  };

  return (
    <div className={`aspect-square w-full select-none ${className}`}>
      {renderGarment()}
    </div>
  );
};
