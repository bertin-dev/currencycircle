import React from "react";
import { StyleSheet, View, Animated, useWindowDimensions } from "react-native";
import colors from "../styles/colors";

interface PaginatorProps {
    data: { id: string }[];
    scrollX: Animated.Value;
}

const PaginatorComponent: React.FC<PaginatorProps> = ({ data, scrollX }) => {
    const { width } = useWindowDimensions();
    return (
        <View style={{ flexDirection: "row", height: 24, paddingHorizontal: 25, alignItems: "center" }}>
            {data.map((_, i) => {
                const inputRange = [(i - 1) * width, i * width, (i + 1) * width];
                // Animation pour la largeur des points
                const dotWidth = scrollX.interpolate({
                    inputRange,
                    outputRange: [10, 15, 10],
                    extrapolate: "clamp",
                });
                // Animation pour l'opacité des points
                const opacity = scrollX.interpolate({
                    inputRange,
                    outputRange: [1, 1, 1],
                    extrapolate: "clamp",
                });

                // Animation pour la couleur
                const backgroundColor = scrollX.interpolate({
                    inputRange,
                    outputRange: [colors.white, colors.primary, colors.white], // Blanc en focus
                });

                return (
                    <Animated.View
                        style={[styles.dot, { width: dotWidth, opacity, backgroundColor }]}
                        key={i.toString()}
                    />
                );
            })}
        </View>
    );
};

const styles = StyleSheet.create({
    dot: {
        height: 10,
        borderRadius: 5,
        marginHorizontal: 8,
    },
});

export default PaginatorComponent;
