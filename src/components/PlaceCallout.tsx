import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Place } from '../models/Place';

interface PlaceMarkerProps {
    place: Place;
}

export const PlaceCallout: React.FC<PlaceMarkerProps> = ({ place }) => {
    return (
        <View style={styles.container}>
            <Text style={styles.name}>{place.name}</Text>
            <Text style={styles.distance}>{place.distance.toFixed(2)} km away</Text>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        padding: 10,
        backgroundColor: 'white',
        borderRadius: 8,
        minWidth: 150,
    },
    name: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#333',
    },
    distance: {
        fontSize: 14,
        color: '#666',
        marginTop: 4,
    },
});
