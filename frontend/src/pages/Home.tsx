import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';
// import Navbar from '../components/Navbar';
import { useAlerts } from '../context/AlertContext';

// Fix for missing marker icons in React Leaflet
import icon from 'leaflet/dist/images/marker-icon.png';
import iconShadow from 'leaflet/dist/images/marker-shadow.png';

let DefaultIcon = L.icon({
    iconUrl: icon,
    shadowUrl: iconShadow,
    iconSize: [25, 41],
    iconAnchor: [12, 41]
});

L.Marker.prototype.options.icon = DefaultIcon;

const Home = () => {
    const position: [number, number] = [20.5937, 78.9629]; // Default: India center
    const { alerts } = useAlerts();

    // Helper to extract coordinates from location string (very basic for demo)
    // In real app, you'd geocode the location string
    const getCoordinates = (loc: string): [number, number] => {
        // Mock mapping for demo cities
        const cities: { [key: string]: [number, number] } = {
            'mumbai': [19.0760, 72.8777],
            'delhi': [28.7041, 77.1025],
            'chennai': [13.0827, 80.2707],
            'kolkata': [22.5726, 88.3639],
            'bengaluru': [12.9716, 77.5946],
            'hyderabad': [17.3850, 78.4867],
            'odisha': [20.9517, 85.0985]
        };
        const key = loc.toLowerCase().split(',')[0].trim();
        return cities[key] || [20.5937 + (Math.random() - 0.5) * 5, 78.9629 + (Math.random() - 0.5) * 5];
    };

    return (
        <div className="home-container">
            <header className="hero">
                <h1>Disaster Alert System</h1>
                <p>Real-time updates on disasters and relief resources.</p>
            </header>

            <div className="map-wrapper">
                <MapContainer center={position} zoom={5} scrollWheelZoom={true} style={{ height: '70vh', width: '100%' }}>
                    <TileLayer
                        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                    />
                    {alerts.map(alert => (
                        <Marker key={alert.id} position={getCoordinates(alert.location)}>
                            <Popup>
                                <strong>{alert.type}</strong> <br />
                                Severity: {alert.severity} <br />
                                Location: {alert.location} <br />
                                {alert.description}
                            </Popup>
                        </Marker>
                    ))}
                </MapContainer>
            </div>

            <div className="info-section">
                <h2>Active Alerts</h2>
                <ul className="alert-list">
                    {alerts.length === 0 ? (
                        <p>No active alerts at the moment.</p>
                    ) : (
                        alerts.map(alert => (
                            <li key={alert.id} className={`alert-item ${alert.severity.toLowerCase()}`}>
                                <strong>{alert.type} in {alert.location}</strong>
                                <span className={`badge ${alert.severity.toLowerCase()}`}>{alert.severity}</span>
                                <p>{alert.description}</p>
                                <span className="time">{new Date(alert.timestamp).toLocaleTimeString()}</span>
                            </li>
                        ))
                    )}
                </ul>
            </div>
        </div>
    );
};

export default Home;
