"use client";

import { useEffect, useRef } from "react";
import mapboxgl from "mapbox-gl";
import "mapbox-gl/dist/mapbox-gl.css";
import { Satellite } from "lucide-react";
import { createRoot } from "react-dom/client";
import styles from "./index.module.css";

export default function SataliteMap() {
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<mapboxgl.Map | null>(null);
  const requestRef = useRef<number | null>(null);

  const mapboxToken = process.env.NEXT_PUBLIC_MAPBOX_ACCESS_TOKEN;

  useEffect(() => {
    if (!mapContainerRef.current || !mapboxToken) return;

    mapboxgl.accessToken = mapboxToken;

    mapRef.current = new mapboxgl.Map({
      container: mapContainerRef.current,
      style: "mapbox://styles/mapbox/light-v11",
      center: [10, 30],
      zoom: 1.1,
      projection: { name: "mercator" },
      interactive: true, // Allow interaction but keep it looking static-ready
      renderWorldCopies: false,
      scrollZoom: false,
      boxZoom: false,
      doubleClickZoom: false,
      touchZoomRotate: false,
      dragRotate: false,
      dragPan: false,
      keyboard: false,
      maxBounds: [
        [-180, -85],
        [180, 85],
      ],
    });

    const createArc = (
      start: [number, number],
      end: [number, number],
      segments = 64
    ) => {
      const coords: [number, number][] = [];
      const [lng1, lat1] = start;
      const [lng2, lat2] = end;

      for (let i = 0; i <= segments; i++) {
        const t = i / segments;
        const lng = lng1 + (lng2 - lng1) * t;
        const lat = lat1 + (lat2 - lat1) * t + Math.sin(Math.PI * t) * 8; // Simple arc effect
        coords.push([lng, lat]);
      }
      return coords;
    };

    mapRef.current.on("load", () => {
      if (!mapRef.current) return;

      // Further simplify the style by hiding labels and borders
      const style = mapRef.current.getStyle();
      if (style.layers) {
        style.layers.forEach((layer) => {
          // Hide all symbol layers (labels)
          if (layer.type === "symbol") {
            mapRef.current?.setLayoutProperty(layer.id, "visibility", "none");
          }
          // Make land slightly darker/monochrome
          if (layer.id === "land" || layer.id === "background") {
            mapRef.current?.setPaintProperty(
              layer.id,
              "background-color",
              "#f0f2f5"
            );
          }
          if (layer.id === "water") {
            mapRef.current?.setPaintProperty(layer.id, "fill-color", "#C5E3FE");
          }
        });
      }

      // Add source for the lines
      mapRef.current.addSource("route", {
        type: "geojson",
        data: {
          type: "FeatureCollection",
          features: [
            {
              type: "Feature",
              properties: { dashed: false },
              geometry: {
                type: "LineString",
                coordinates: createArc([-120, 35], [-74, 40]),
              },
            },
            {
              type: "Feature",
              properties: { dashed: false },
              geometry: {
                type: "LineString",
                coordinates: createArc([-74, 40], [-20, 35]),
              },
            },
            {
              type: "Feature",
              properties: { dashed: true },
              geometry: {
                type: "LineString",
                coordinates: createArc([-20, 35], [15, 45]),
              },
            },
            {
              type: "Feature",
              properties: { dashed: false },
              geometry: {
                type: "LineString",
                coordinates: createArc([15, 45], [45, 25]),
              },
            },
            {
              type: "Feature",
              properties: { dashed: true },
              geometry: {
                type: "LineString",
                coordinates: createArc([45, 25], [75, 20]),
              },
            },
            {
              type: "Feature",
              properties: { dashed: false },
              geometry: {
                type: "LineString",
                coordinates: createArc([75, 20], [110, 15]),
              },
            },
            {
              type: "Feature",
              properties: { dashed: false },
              geometry: {
                type: "LineString",
                coordinates: createArc([110, 15], [140, 35]),
              },
            },
          ],
        },
      });

      // Add solid lines layer
      mapRef.current.addLayer({
        id: "route-solid",
        type: "line",
        source: "route",
        filter: ["==", ["get", "dashed"], false],
        layout: {
          "line-join": "round",
          "line-cap": "round",
        },
        paint: {
          "line-color": "#546e7a",
          "line-width": 2,
          "line-opacity": 0.8,
        },
      });

      // Add dashed lines layer
      mapRef.current.addLayer({
        id: "route-dashed",
        type: "line",
        source: "route",
        filter: ["==", ["get", "dashed"], true],
        layout: {
          "line-join": "round",
          "line-cap": "round",
        },
        paint: {
          "line-dasharray": [2, 2],
          "line-color": "#0277bd",
          "line-width": 2,
        },
      });

      // Add markers
      const markerPoints: [number, number][] = [
        [-120, 35],
        [-74, 40],
        [-20, 35],
        [15, 45],
        [45, 25],
        [75, 20],
        [110, 15],
        [140, 35],
      ];

      markerPoints.forEach((point, index) => {
        const el = document.createElement("div");
        el.className = styles.marker;
        // Make some markers active for visual variety
        if (index === 1 || index === 2 || index === 4 || index === 7) {
          el.classList.add(styles.activeMarker);
        }

        new mapboxgl.Marker(el).setLngLat(point).addTo(mapRef.current!);
      });

      // Add a satellite icon marker
      const satEl = document.createElement("div");
      satEl.className = styles.satelliteMarker;
      const root = createRoot(satEl);
      root.render(<Satellite size={20} color="#0277bd" />);

      // Combine all arc coordinates into one continuous path for animation
      // Added two segments to loop around the world (140 -> 180 and -180 -> -120)
      const fullPath: [number, number][] = [
        ...createArc([-120, 35], [-74, 40]),
        ...createArc([-74, 40], [-20, 35]).slice(1),
        ...createArc([-20, 35], [15, 45]).slice(1),
        ...createArc([15, 45], [45, 25]).slice(1),
        ...createArc([45, 25], [75, 20]).slice(1),
        ...createArc([75, 20], [110, 15]).slice(1),
        ...createArc([110, 15], [140, 35]).slice(1),
        ...createArc([140, 35], [179.9, 42]).slice(1), // Move to right edge
        ...createArc([-179.9, 42], [-120, 35]).slice(1), // Reappear from left edge
      ];

      const satelliteMarker = new mapboxgl.Marker(satEl)
        .setLngLat(fullPath[0])
        .setRotation(-45)
        .addTo(mapRef.current!);

      // Animation variables
      let step = 0;
      const speed = 0.6;
      const latOffset = 5;

      const animate = () => {
        if (!mapRef.current) return;

        step += speed;
        const currentIndex = Math.floor(step) % fullPath.length;
        const nextIndex = (currentIndex + 1) % fullPath.length;

        const currentPos = fullPath[currentIndex];
        const nextPos = fullPath[nextIndex];

        // Update position with vertical offset
        satelliteMarker.setLngLat([currentPos[0], currentPos[1] + latOffset]);

        // Calculate rotation to face the movement direction
        const lngDiff = nextPos[0] - currentPos[0];

        // Skip rotation update during the "jump" across the world edges
        if (Math.abs(lngDiff) < 180) {
          const angle =
            (Math.atan2(nextPos[1] - currentPos[1], lngDiff) * 180) / Math.PI;
          satelliteMarker.setRotation(angle + 45); // +45 to align the icon correctly
        }

        requestRef.current = requestAnimationFrame(animate);
      };

      requestRef.current = requestAnimationFrame(animate);
    });

    // Cleanup on unmount
    return () => {
      if (requestRef.current) {
        cancelAnimationFrame(requestRef.current);
      }
      mapRef.current?.remove();
    };
  }, [mapboxToken]);

  if (!mapboxToken) {
    return (
      <div className={styles.error}>
        <p>Mapbox access token is missing.</p>
        <p>
          Please add <code>NEXT_PUBLIC_MAPBOX_ACCESS_TOKEN</code> to your{" "}
          <code>.env.local</code> file.
        </p>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <div ref={mapContainerRef} className={styles.map} />
    </div>
  );
}
