import React, { FC, useState, useEffect } from 'react'
import { MapContainer, TileLayer, Popup, Marker, useMap } from 'react-leaflet'
import { LatLngExpression } from 'leaflet';
import 'leaflet/dist/leaflet.css'
import "./LeafletMap.scss"
import { MarkdownRemarkFrontmatterLocations } from '../graphql';

interface LeafletMapProps {
  locations: MarkdownRemarkFrontmatterLocations[];
  zoom?: number;
}

const LeafletMap: FC<LeafletMapProps> = ({locations, zoom = 15}) => {
  // Leaflet touches window/document, so render the map only after mount.
  const [mounted, setMounted] = useState(false);
  useEffect(() => { setMounted(true); }, []);

  if (!mounted) {
    return <div style={{ height: '50vh', width: '100%', zIndex: 10 }} />;
  }

  const mapPosition: LatLngExpression = [parseFloat(locations[0].lat), parseFloat(locations[0].lng)];

  const isIOS = /iPad|iPhone|iPod/.test(window.navigator.platform) || (window.navigator.platform === 'MacIntel' && window.navigator.maxTouchPoints > 1)

  return (
    <MapContainer
      center={mapPosition}
      zoom={zoom}
      style={{ height: '50vh', width: '100%', zIndex: 10 }}
      scrollWheelZoom={false}
    >
      <TileLayer
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        attribution="&copy; <a href=&quot;http://osm.org/copyright&quot;>OpenStreetMap</a> contributors"
      />
      {locations?.map(location => {
        const position: LatLngExpression = [parseFloat(location.lat), parseFloat(location.lng)];
        return (
          <Marker position={position} key={location.title}>
            <Popup closeButton={false} closeOnClick={false} closeOnEscapeKey={false} onClose={() => { }} autoClose={false}>
              <p>
                {location.title}
              </p>
              {isIOS ?
                <a href={`maps://?q=${location.lat},${location.lng}(LABEL)`} target="_blank" rel="noreferrer noopener">Navigation</a> :
                <a className="d-lg-none" href={`geo:0,0?q=${location.lat},${location.lng}(${encodeURI(location.title)})`}>Navigation</a>
              }
              {location.mapLink &&
                <>
                  <a className="d-none d-lg-block" href={location.mapLink} target="_blank" rel="noreferrer noopener">Google Maps</a>
                </>
              }
            </Popup>
          </Marker>
        )
      })}
    </MapContainer>
  )
}

export default LeafletMap
