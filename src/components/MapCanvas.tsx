import mapSvg from '../assets/gemz-map.svg?raw';
import './MapCanvas.css';

export function MapCanvas() {
  return (
    <div className="map-canvas" aria-hidden="true">
      <div className="map-canvas__tiles" dangerouslySetInnerHTML={{ __html: mapSvg }} />
      <div className="map-canvas__fade map-canvas__fade--top" />
      <div className="map-canvas__fade map-canvas__fade--bottom" />
    </div>
  );
}
