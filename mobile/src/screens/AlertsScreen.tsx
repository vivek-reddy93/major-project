import React, { useState } from 'react';
import { StyleSheet, View, Text, FlatList, RefreshControl } from 'react-native';

const mockAlerts = [
    { id: '1', type: 'Flood', location: 'Mumbai', severity: 'Critical', time: '2 mins ago', desc: 'Heavy rains caused flooding.' },
    { id: '2', type: 'Cyclone', location: 'Odisha', severity: 'High', time: '1 hour ago', desc: 'Cyclone approaching coast.' },
    { id: '3', type: 'Earthquake', location: 'Delhi', severity: 'Low', time: '5 hours ago', desc: 'Minor tremors felt.' },
];

export default function AlertsScreen() {
    const [refreshing, setRefreshing] = useState(false);
    const [alerts, setAlerts] = useState(mockAlerts);

    const onRefresh = React.useCallback(() => {
        setRefreshing(true);
        // Simulate fetch
        setTimeout(() => {
            setRefreshing(false);
        }, 1000);
    }, []);

    const renderItem = ({ item }: { item: any }) => (
        <View style={[styles.card, item.severity === 'Critical' ? styles.critical : styles.normal]}>
            <View style={styles.header}>
                <Text style={styles.title}>{item.type} - {item.location}</Text>
                <Text style={styles.time}>{item.time}</Text>
            </View>
            <Text style={styles.severity}>Severity: {item.severity}</Text>
            <Text style={styles.desc}>{item.desc}</Text>
        </View>
    );

    return (
        <View style={styles.container}>
            <FlatList
                data={alerts}
                renderItem={renderItem}
                keyExtractor={item => item.id}
                refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
                contentContainerStyle={styles.list}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f5f5f5',
        paddingTop: 10,
    },
    list: {
        padding: 10,
    },
    card: {
        backgroundColor: 'white',
        padding: 15,
        borderRadius: 10,
        marginBottom: 10,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.2,
        shadowRadius: 1.41,
        elevation: 2,
        borderLeftWidth: 5,
    },
    critical: {
        borderLeftColor: '#D00000',
    },
    normal: {
        borderLeftColor: '#457B9D',
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 5,
    },
    title: {
        fontSize: 18,
        fontWeight: 'bold',
    },
    time: {
        color: '#666',
        fontSize: 12,
    },
    severity: {
        color: '#D00000',
        fontWeight: '600',
        marginBottom: 5,
    },
    desc: {
        color: '#333',
    }
});
