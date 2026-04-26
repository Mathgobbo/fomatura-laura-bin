"use client";

import { useEffect, useMemo, useState } from "react";
import type { Feature, FeatureCollection, Geometry } from "geojson";
import L, { type Layer } from "leaflet";
import { useRouter } from "next/navigation";
import { GeoJSON, MapContainer, TileLayer, useMap } from "react-leaflet";

type ConservationProperties = {
  id?: number;
  nome?: string;
  administra?: string;
  tipo_unida?: string;
  superficie?: string;
  grupo_prot?: string;
};

type ConservationFeature = Feature<Geometry, ConservationProperties>;
type ConservationCollection = FeatureCollection<
  Geometry,
  ConservationProperties
>;
type LayerWithElement = Layer & {
  getElement: () => HTMLElement | SVGElement | undefined;
};
type ConservationMapProps = {
  enableFeatureNavigation?: boolean;
  unitId?: string;
};

const geoJsonUrl = "/ucs/UC-formatura-completo.geojson";
const fallbackCenter: [number, number] = [-27.5954, -48.548];

function FitGeoJsonBounds({ data }: { data: ConservationCollection }) {
  const map = useMap();

  useEffect(() => {
    const bounds = L.geoJSON(data).getBounds();

    if (bounds.isValid()) {
      map.fitBounds(bounds, {
        padding: [28, 28],
      });
    }
  }, [data, map]);

  return null;
}

function bindFeatureNavigation(
  feature: ConservationFeature,
  layer: Layer,
  navigateToUnit: (feature: ConservationFeature) => void,
) {
  const properties = feature.properties;

  if (!properties) return;

  layer.on({
    click: () => navigateToUnit(feature),
    mouseover: () => {
      const element =
        "getElement" in layer ? (layer as LayerWithElement).getElement() : null;

      if (element) element.style.cursor = "pointer";
    },
  });
}

export function ConservationMap({
  enableFeatureNavigation = true,
  unitId,
}: ConservationMapProps) {
  const router = useRouter();
  const [data, setData] = useState<ConservationCollection | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let isMounted = true;

    async function loadGeoJson() {
      try {
        const response = await fetch(geoJsonUrl);
        if (!response.ok) throw new Error("Nao foi possivel carregar o mapa.");
        const geoJson = (await response.json()) as ConservationCollection;
        const focusedGeoJson = unitId
          ? {
              ...geoJson,
              features: geoJson.features.filter(
                (feature) => String(feature.properties?.id) === unitId,
              ),
            }
          : geoJson;

        if (!focusedGeoJson.features.length) {
          throw new Error("Unidade de conservacao nao encontrada.");
        }

        if (isMounted) setData(focusedGeoJson);
      } catch {
        if (isMounted)
          setError("Nao foi possivel carregar as unidades de conservacao.");
      }
    }

    loadGeoJson();

    return () => {
      isMounted = false;
    };
  }, [unitId]);

  const geoJsonStyle = useMemo(
    () => ({
      color: "#286181",
      fillColor: "#77a6c4",
      fillOpacity: 0.32,
      opacity: 0.95,
      weight: 2,
    }),
    [],
  );

  function navigateToUnit(feature: ConservationFeature) {
    const unitId = feature.properties?.id;
    if (!unitId) return;
    router.push(`/unidades-de-conservacao/${unitId}`);
  }

  return (
    <section className="flex flex-col gap-4 px-1">
      <div className="relative min-h-105 overflow-hidden rounded-lg border border-primary/10 bg-surface shadow-sm sm:min-h-130">
        {!data && !error && (
          <div className="absolute inset-0 z-500 grid place-items-center bg-surface text-sm font-medium text-foreground/70">
            Carregando mapa...
          </div>
        )}

        {error && (
          <div className="absolute inset-0 z-500 grid place-items-center bg-surface px-6 text-center text-sm font-medium text-foreground/70">
            {error}
          </div>
        )}

        <MapContainer
          center={fallbackCenter}
          zoom={30}
          scrollWheelZoom={true}
          className={unitId ? "h-105 w-full sm:h-130" : "h-105 w-full sm:h-180"}
        >
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />

          {data && (
            <>
              <GeoJSON
                data={data}
                style={geoJsonStyle}
                onEachFeature={(feature, layer) =>
                  enableFeatureNavigation
                    ? bindFeatureNavigation(
                        feature as ConservationFeature,
                        layer,
                        navigateToUnit,
                      )
                    : undefined
                }
              />
              <FitGeoJsonBounds data={data} />
            </>
          )}
        </MapContainer>
      </div>
    </section>
  );
}
