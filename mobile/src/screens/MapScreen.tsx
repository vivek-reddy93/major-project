import React, { useState, useEffect } from 'react';
import { StyleSheet, View, Text } from 'react-native';
import MapView, { Marker } from 'react-native-maps';
import * as Location from 'expo-location';

export default function MapScreen() {
    const [location, setLocation] = useState<Location.LocationObject | null>(null);
    const [errorMsg, setErrorMsg] = useState<string | null>(null);

    useEffect(() => {
        (async () => {
            let { status } = await Location.requestForegroundPermissionsAsync();
            if (status !== 'granted') {
                setErrorMsg('Permission to access location was denied');
                return;
            }

            let location = await Location.getCurrentPositionAsync({});
            setLocation(location);
        })();
    }, []);

    return (
        <View style={styles.container}>
            <MapView
                style={styles.map}
                initialRegion={{
                    latitude: 20.5937,
                    longitude: 78.9629,
                    latitudeDelta: 15,
                    longitudeDelta: 15,
                }}
                showsUserLocation={true}
            >
                {/* Mock Alert Marker */}
                <Marker
                    coordinate={{ latitude: 19.0760, longitude: 72.8777 }}
                    title={"Flood Alert: Mumbai"}
                    description={"High severity flood warning."}
                    pinColor="red"
                />
                {/* Mock Resource Marker */}
                <Marker
                    coordinate={{ latitude: 28.6139, longitude: 77.2090 }}
                    title={"Food Distribution: Delhi"}
                    description={"500 packets available."}
                    pinColor="blue"
                />
            </MapView>
            {errorMsg && (
                <View style={styles.errorContainer}>
                    <Text style={styles.errorText}>{errorMsg}</Text>
                </View>
            )}
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    map: {
        width: '100%',
        height: '100%',
    },
    errorContainer: {
        position: 'absolute',
        bottom: 20,
        left: 20,
        backgroundColor: 'rgba(255,0,0,0.7)',
        padding: 10,
        borderRadius: 5,
    },
    errorText: {
        color: 'white',
    }
});
