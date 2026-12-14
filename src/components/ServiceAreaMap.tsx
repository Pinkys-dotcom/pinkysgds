"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { serviceAreaMapPoints } from "@/lib/site";
import { serviceAreas } from "@/lib/serviceAreas";

const LABEL_OFFSET = 12;

function labelPosition(x: number, y: number, dir: "top" | "bottom" | "left" | "right") {
  switch (dir) {
    case "top":
      return { x, y: y - LABEL_OFFSET, anchor: "middle" as const };
    case "bottom":
      return { x, y: y + LABEL_OFFSET + 10, anchor: "middle" as const };
    case "left":
      return { x: x - LABEL_OFFSET, y: y + 4, anchor: "end" as const };
    case "right":
      return { x: x + LABEL_OFFSET, y: y + 4, anchor: "start" as const };
  }
}

export default function ServiceAreaMap() {
  const [activeName, setActiveName] = useState("Phoenix");
  const pointerType = useRef("");
  const wasActive = useRef(false);
  const active = serviceAreas.find((area) => area.name === activeName);

  return (
    <div>
      <svg
        viewBox="0 0 700 500"
        role="group"
        aria-label="Map of the Phoenix metro area showing the cities Pinky's Garage Doors services"
        className="w-full h-auto"
      >
        <title>Pinky&apos;s Garage Doors service area map</title>
        <rect x="0" y="0" width="700" height="500" rx="16" fill="#f1e6cf" />

        {/* subtle street grid */}
        <g stroke="#1a1a1a" strokeOpacity="0.08" strokeWidth="1.5">
          {[80, 160, 240, 320, 400, 460].map((y) => (
            <line key={`h${y}`} x1="20" y1={y} x2="680" y2={y} />
          ))}
          {[100, 200, 300, 400, 500, 600].map((x) => (
            <line key={`v${x}`} x1={x} y1="20" x2={x} y2="480" />
          ))}
        </g>

        {/* stylized loop "freeway" */}
        <rect
          x="150"
          y="110"
          width="380"
          height="290"
          rx="140"
          fill="none"
          stroke="#d46a7a"
          strokeOpacity="0.35"
          strokeWidth="3"
        />

        {serviceAreaMapPoints.map((city) => {
          const area = serviceAreas.find((a) => a.name === city.name);
          if (!area) return null;

          const label = labelPosition(city.x, city.y, city.labelDir);
          const isActive = city.name === activeName;
          const r = (city.major ? 9 : 6) + (isActive ? 3 : 0);

          return (
            <Link
              key={city.name}
              href={`/service-areas/${area.slug}`}
              aria-label={`Garage door service in ${city.name}`}
              className="cursor-pointer"
              onPointerEnter={(e) => {
                if (e.pointerType === "mouse") setActiveName(city.name);
              }}
              onPointerDown={(e) => {
                pointerType.current = e.pointerType;
                wasActive.current = isActive;
              }}
              onFocus={() => setActiveName(city.name)}
              onClick={(e) => {
                // Touch screens have no hover: the first tap shows the city card,
                // a second tap on the same city opens its page.
                if (pointerType.current === "touch" && !wasActive.current) {
                  e.preventDefault();
                  setActiveName(city.name);
                }
                pointerType.current = "";
              }}
            >
              {/* larger invisible target so small dots are easy to hit */}
              <circle cx={city.x} cy={city.y} r="24" fill="transparent" />
              <circle
                cx={city.x}
                cy={city.y}
                r={r}
                fill={isActive ? "#1a1a1a" : "#d46a7a"}
                stroke={isActive ? "#d46a7a" : "#1a1a1a"}
                strokeWidth={isActive ? 3 : 1.5}
              />
              {(city.major || isActive) && (
                <circle
                  cx={city.x}
                  cy={city.y}
                  r={r + 5}
                  fill="none"
                  stroke="#d46a7a"
                  strokeOpacity={isActive ? 0.8 : 0.4}
                  strokeWidth="2"
                />
              )}
              <text
                x={label.x}
                y={label.y}
                textAnchor={label.anchor}
                fontSize={city.major ? 20 : 15}
                fontWeight={city.major ? 800 : 700}
                textDecoration={isActive ? "underline" : undefined}
                fill="#1a1a1a"
              >
                {city.name}
              </text>
            </Link>
          );
        })}
      </svg>

      {active && (
        <div
          aria-live="polite"
          className="mt-4 flex flex-col items-center gap-4 rounded-lg border border-ink/10 bg-white p-5 text-center shadow-sm sm:flex-row sm:justify-between sm:text-left"
        >
          <div>
            <p className="text-lg font-bold">{active.name}</p>
            <p className="mt-1 text-sm text-ink/70">{active.tagline}</p>
            <Link
              href={`/service-areas/${active.slug}`}
              className="mt-2 inline-block text-sm font-bold uppercase tracking-wide text-rose hover:text-rose-dark"
            >
              View {active.name} Details →
            </Link>
          </div>
          <Link
            href="/book"
            className="shrink-0 rounded-md bg-rose px-4 py-2.5 text-sm font-semibold text-ink transition-colors hover:bg-rose-dark"
          >
            Book Now
          </Link>
        </div>
      )}
      <p className="mt-3 text-center text-sm text-ink/60">
        Hover over or tap a city on the map to explore it.
      </p>
    </div>
  );
}
