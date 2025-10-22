import { useEffect, useState, useCallback } from 'react';

const { Tmapv2 } = window;

export const useMap = (mapRef, { onClickRestArea, selectedRestAreaId, setSelectedRestAreaId, setRouteInfo: setRouteInfoFromPage }) => {
  const [map, setMap] = useState(null);
  const [markers, setMarkers] = useState({ start: null, end: null });
  const [polyline, setPolyline] = useState(null);
  const [routeInfo, setRouteInfo] = useState(null);
  const [restMarkers, setRestMarkers] = useState([]);

// 카드 클릭시 맵 이동
  const moveToRestArea = (latitude, longitude) => {
  if (!map) return;
  const position = new Tmapv2.LatLng(latitude, longitude);
  map.setCenter(position);
  map.setZoom(14); 
};

  useEffect(() => {
    if (!mapRef.current || mapRef.current.firstChild || map) return;

    const createdMap = new Tmapv2.Map(mapRef.current, {
      center: new Tmapv2.LatLng(37.5665, 126.9780),
      width: "100%",
      height: "100%",
      zoom: 14,
    });

    setMap(createdMap);
  }, [mapRef, map]);

  // poi 요청 함수
  const fetchPOIs = async ({ start, end, pathCoords }) => {
  if (!start || !end || !pathCoords?.length) return;

  const token = localStorage.getItem("accessToken");

  const sampledCoords = pathCoords.filter((_, i) => i % Math.ceil(pathCoords.length / 300) === 0);

  let lineString = sampledCoords
    .map(coord => `${coord.longitude},${coord.latitude}`)
    .join("_");

   
  const body = {
  startX: start.longitude.toString(),
  startY: start.latitude.toString(),
  endX: end.longitude.toString(),
  endY: end.latitude.toString(),
  userX: start.longitude.toString(),
  userY: start.latitude.toString(),
  radius: "2",
  searchType: "category",
  searchCategory : "C01",
  lineString: lineString
};

console.log("요청 바디:", JSON.stringify(body, null, 2)); 
console.log("lineString 길이:", lineString.length);

  try {
    const res = await fetch("http://lgcns-miniproject.kro.kr:8088/api/v1/mini/tmap/poi_of_route", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(body),
    });

    if (!res.ok) {
      const errText = await res.text();
      console.error(`API 오류 [${res.status}]:`, errText);
      return null;
    }

    const result = await res.json();
    console.log("fetchPOIs 응답:", result);
    return result;
  } catch (err) {
    console.error("fetchPOIs 에러:", err);
    return null;
  }
};




  const setMarker = useCallback((type, coord) => {
    if (!map) return;

    if (!coord || !coord.latitude || !coord.longitude) {
    if (markers[type]) {
      markers[type].setMap(null);
      setMarkers((prev) => ({ ...prev, [type]: null }));
    }
    return;
    }

    const position = new Tmapv2.LatLng(coord.latitude, coord.longitude);

    if (markers[type]) {
      markers[type].setMap(null);
    }

    const iconUrl =
      type === 'start'
        ? '/assets/start-marker.png'
        : '/assets/end-marker.png';

    const marker = new Tmapv2.Marker({
      position,
      map,
      icon: iconUrl,
      iconSize: new Tmapv2.Size(40, 40),
      iconAnchor: new Tmapv2.Point(20, 40),
    });

    map.setCenter(position);
    setMarkers((prev) => ({ ...prev, [type]: marker }));
  }, [map, markers]);


  const setRestAreaMarkers = useCallback(
  (restAreas, highlightFn) => {
    if (!map) return;

    // 기존 마커 제거
    restMarkers.forEach(marker => marker.setMap(null));

    const newMarkers = restAreas.map(area => {
      const position = new Tmapv2.LatLng(
        Number(area.yvalue),
        Number(area.xvalue)
      );
      const isSelected = area.restAreaId === selectedRestAreaId;

      const iconUrl = isSelected
        ? "/assets/restarea-marker-selected.png"
        : "/assets/restarea-marker.png";

      const marker = new Tmapv2.Marker({
        position,
        map,
        icon: iconUrl,
        iconSize: new Tmapv2.Size(50, 50),
        iconAnchor: new Tmapv2.Point(18, 36),
      });

      marker.addListener("click", () => {
        console.log("마커 클릭됨", area.restAreaId);
        setSelectedRestAreaId(area.restAreaId);
        if (highlightFn) highlightFn(area.restAreaId);
        if (onClickRestArea) onClickRestArea(area.restAreaId);
      });

      return marker;
    });

    newMarkers.forEach(marker => marker.setMap(map));
    setRestMarkers(newMarkers);
  },
  
  [map, restMarkers, selectedRestAreaId, onClickRestArea, setSelectedRestAreaId]
);






  const drawRoute = useCallback(async (start, end) => {
  if (!start || !end || !map) return;

  const token = localStorage.getItem("accessToken");

  polyline?.setMap(null);

  const requestData = {
    startX: start.longitude,
    startY: start.latitude,
    endX: end.longitude,
    endY: end.latitude,
  };

  try {
    const res = await fetch("http://lgcns-miniproject.kro.kr:8088/api/v1/mini/tmap/route", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(requestData),
    });

    const data = await res.json();
    const features = data.features;

    const pathCoords = [];
    features.forEach((f) => {
    if (f.geometry.type === "LineString") {
        f.geometry.coordinates.forEach(([lon, lat]) => {
        pathCoords.push({
        latitude: lat,
        longitude: lon,
      });
    });
  }
});

    const line = new Tmapv2.Polyline({
      path: pathCoords.map(p => new Tmapv2.LatLng(p.latitude, p.longitude)),
      strokeColor: "#2353f1ff",
      strokeWeight: 6,
      map,
    });

    setPolyline(line);

    const summary = features[0].properties || {};
    setRouteInfoFromPage({
      distance: summary.totalDistance,
      time: summary.totalTime,
    });

    return { polyline: line, pathCoords };
  } catch (err) {
    console.error("경로 요청 실패:", err);
  }
}, [map, polyline]);

// 장소 삭제 후 경로 초기화
    const clearPolyline = () => {
    if (polyline) {
        polyline.setMap(null);
        setPolyline(null);
    }
    };


  return {
    map,
    setMarker,
    drawRoute,
    routeInfo,
    fetchPOIs,
    setRestAreaMarkers,
    clearPolyline,
    moveToRestArea,
  };
};

export function getDistance(lat1, lon1, lat2, lon2) {
  const R = 6371000;
  const dLat = (lat2 - lat1) * Math.PI / 180;
  const dLon = (lon2 - lon1) * Math.PI / 180;
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(lat1 * Math.PI / 180) *
    Math.cos(lat2 * Math.PI / 180) *
    Math.sin(dLon / 2) * Math.sin(dLon / 2);
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}
