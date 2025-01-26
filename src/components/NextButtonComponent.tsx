import React, { useEffect, useRef } from "react";
import { StyleSheet, View, TouchableOpacity, Animated, Text } from "react-native";
import Svg, { Circle, G } from "react-native-svg";
import { AntDesign } from '@expo/vector-icons';
import colors from "../styles/colors";
import {useTranslation} from "react-i18next";

interface NextButtonProps {
    percentage: number;
    scrollTo: () => void;
    goBack: () => void;
    skip: () => void;
    showBack: boolean;
}

const NextButtonComponent: React.FC<NextButtonProps> = ({ percentage, scrollTo, goBack, skip, showBack}) => {
    const size = 70;
    const strokeWidth = 1;
    const center = size / 2;
    const radius = size / 2 - strokeWidth / 2;
    const circumference = 2 * Math.PI * radius;
    const { t } = useTranslation();
    const progressAnimation = useRef(new Animated.Value(0)).current;
    const progressRef = useRef<any>(null);

    const animation = (toValue: number) => {
        return Animated.timing(progressAnimation, {
            toValue,
            duration: 250,
            useNativeDriver: true,
        }).start();
    };

    useEffect(() => {
        animation(percentage);
    }, [percentage]);

    useEffect(() => {
        const listener = progressAnimation.addListener((value) => {
            const strokeDashoffset =
                circumference - (circumference * value.value) / 100;

            if (progressRef?.current) {
                progressRef.current.setNativeProps({
                    strokeDashoffset,
                });
            }
        });

        return () => {
            progressAnimation.removeListener(listener);
        };
    }, [percentage]);

    return (
        <View style={styles.container}>
            {/* Bouton Back */}
            {showBack && (
                <TouchableOpacity
                    onPress={goBack}
                    style={[styles.textButton, { left: 20 }]}>
                    <Text style={styles.text}>{t('back')}</Text>
                </TouchableOpacity>
            )}

            {/* Bouton circulaire Next */}
            <Svg
                width={size}
                height={size}>
                <G rotation={-90} origin={`${center}, ${center}`}>
                    <Circle
                        stroke="#E6E7E8"
                        cx={center}
                        cy={center}
                        r={radius}
                        strokeWidth={strokeWidth}
                        fill="transparent"
                    />
                    <Circle
                        ref={progressRef}
                        stroke={colors.secondary}
                        cx={center}
                        cy={center}
                        r={radius}
                        strokeWidth={strokeWidth}
                        strokeDasharray={circumference}
                        fill="transparent"
                    />
                </G>
            </Svg>
            <TouchableOpacity
                onPress={scrollTo}
                style={styles.button}
                activeOpacity={0.6}>
                <AntDesign name="arrowright" size={32} color={colors.white} />
            </TouchableOpacity>

            {/* Bouton Skip */}
            <TouchableOpacity
                onPress={skip}
                style={[styles.textButton, { right: 20 }]}>
                <Text style={styles.text}>{t('skip')}</Text>
            </TouchableOpacity>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flexDirection: "row",
        justifyContent: "center",
        alignItems: "center",
        paddingVertical: 5
    },
    button: {
        position: "absolute",
        backgroundColor: colors.primary,
        borderRadius: 100,
        padding: 10,
    },
    textButton: {
        position: "absolute",
        padding: 10,
    },
    text: {
        color: colors.white,
        fontSize: 18,
        fontWeight: "regular",
        fontFamily: "Montserrat"
    },
});

export default NextButtonComponent;
