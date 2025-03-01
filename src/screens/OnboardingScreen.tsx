import React, { useState, useRef } from "react";
import {FlatList, StyleSheet, View, Animated, ImageBackground} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import NextButtonComponent from "../components/NextButtonComponent";
import OnboardingItemComponent from "../components/OboardingItemComponent";
import PaginatorComponent from "../components/PaginatorComponent";
import slides, {Slide} from "../models/slides";
import {height, width} from "../utils/dimensions";

const OnboardingScreen: React.FC<{ navigation: any }> = ({ navigation }) => {
    const [currentIndex, setCurrentIndex] = useState<number>(0);
    const scrollX = useRef(new Animated.Value(0)).current;
    const slidesRef = useRef<FlatList<Slide>>(null);

    const viewableItemChanged = useRef(
        ({ viewableItems }: { viewableItems: Array<{ index: number | null }> }) => {
            if (viewableItems[0]?.index !== null) {
                setCurrentIndex(viewableItems[0].index);
            }
        }
    ).current;

    const viewConfig = useRef({ viewAreaCoveragePercentThreshold: 50 }).current;

    const scrollTo = async () => {
        if (currentIndex < slides.length - 1) {
            slidesRef.current?.scrollToIndex({ index: currentIndex + 1 });
        } else {
            try {
                await AsyncStorage.setItem("@viewedOnboarding", "true");
                navigation.navigate('Login');
            } catch (err) {
                console.error("Error @setItem: ", err);
            }
        }
    };

    const goBack = () => {
        if (currentIndex > 0) {
            slidesRef.current?.scrollToIndex({ index: currentIndex - 1 });
        }
    };

    const skip = async () => {
        try {
            await AsyncStorage.setItem("@viewedOnboarding", "true");
            // Naviguer directement vers la page d'accueil
            navigation.navigate("Login");
        } catch (err) {
            console.error("Error @setItem: ", err);
        }
    };

    return (
        <View style={styles.container}>
            <ImageBackground
                source={require("../../assets/images/bg.png")}
                style={[styles.background, { width, height }]}
                resizeMode="cover">
                <ImageBackground
                    source={require("../../assets/images/bg-slide.png")}
                    style={[styles.background, { width, height }]}
                    resizeMode="cover">
                    <View style={styles.containerItem}>
                        <FlatList
                            data={slides}
                            renderItem={({ item }) => <OnboardingItemComponent item={item} />}
                            horizontal
                            showsHorizontalScrollIndicator={false}
                            pagingEnabled
                            bounces={false}
                            keyExtractor={(item) => item.id}
                            onScroll={Animated.event(
                                [{ nativeEvent: { contentOffset: { x: scrollX } } }],
                                {
                                    useNativeDriver: false,
                                }
                            )}
                            scrollEventThrottle={32}
                            onViewableItemsChanged={viewableItemChanged}
                            viewabilityConfig={viewConfig}
                            ref={slidesRef}
                        />
                    </View>
                    <View>
                        <PaginatorComponent data={slides} scrollX={scrollX} />
                        <NextButtonComponent
                            scrollTo={scrollTo}
                            goBack={goBack}
                            skip={skip}
                            showBack={currentIndex > 0}
                            percentage={(currentIndex + 1) * (100 / slides.length)}
                        />
                    </View>
                </ImageBackground>
            </ImageBackground>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1
    },
    containerItem: {
        flex: 3,
    },
    background: {
        width: '100%',
        height: '100%',
    },
});

export default OnboardingScreen;
