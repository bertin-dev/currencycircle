import React, {useRef, useState} from 'react';
import {
    View,
    Text,
    TouchableOpacity,
    StyleSheet, LayoutRectangle,
} from 'react-native';
import StarRating from 'react-native-star-rating-widget';
import {useTranslation} from "react-i18next";
import {useCustomFonts} from "../hooks/useCustomFonts";
import HeaderWithMenuButtonComponent from "../components/HeaderWithMenuButtonComponent";
import colors from "../styles/colors";

const issuePairs = [
    ['Responsiveness', 'Timeliness'],
    ['Trustworthiness', 'Politeness'],
    ['Competitive Rate', 'Initiative'],
];

const RateSwapScreen = () => {
    const {t} = useTranslation();
    const fontsLoaded = useCustomFonts();
    const [rating, setRating] = useState<number>(4);
    const [selectedIssues, setSelectedIssues] = useState<string[]>([]);

    const handleToggleIssue = (issue: string) => {
        setSelectedIssues(prev =>
            prev.includes(issue) ? prev.filter(i => i !== issue) : [...prev, issue]
        );
    };

    const handleConfirm = () => {
        console.log('Rating:', rating);
        console.log('Selected Issues:', selectedIssues);
    };

    const [progressBarLayout, setProgressBarLayout] = useState<LayoutRectangle | null>(null);
    const [textLayout, setTextLayout] = useState<LayoutRectangle | null>(null);
    const progressBarRef = useRef<View>(null);
    const textRef = useRef<Text>(null);

    // Calcul de la position dynamique
    const getTextPosition = () => {
        if (!progressBarLayout || !textLayout) return { left: 0 };

        const fillWidth = (rating / 5) * progressBarLayout.width;
        return {
            left: fillWidth - (textLayout.width / 2),
        };
    };

    if (!fontsLoaded) return null;

    return (
        <View style={styles.container}>
            <HeaderWithMenuButtonComponent title={t('rate_your_swap')} />

            {/* Section Rating avec barre de progression */}
            <View style={styles.ratingSection}>
                {/* Étoiles en haut */}
                <StarRating
                    rating={rating}
                    onChange={setRating}
                    starSize={24}
                    color={colors.yellowRating}
                    enableHalfStar={false}
                    starStyle={{ marginHorizontal: 24 }}
                    style={styles.stars}
                />
                {/* Barre de progression + échelle sous le numéro */}
                {/*<View style={styles.progressWrapper}>
                    <View style={styles.progressBar}>
                        <View style={[
                            styles.progressFill,
                            { width: `${(rating / 5) * 100}%` }
                        ]}/>
                    </View>
                    <Text style={styles.ratingScale}>/5.0</Text>
                </View>*/}
                {/* Numéro centré sous les étoiles */}
                {/*<Text style={styles.ratingNumber}>{rating.toFixed(1)}</Text>*/}

                {/* Conteneur de la barre de progression */}
                <View
                    ref={progressBarRef}
                    style={styles.progressWrapper}
                    onLayout={() => {
                        progressBarRef.current?.measureInWindow((x, y, width, height) => {
                            setProgressBarLayout({ x, y, width, height });
                        });
                    }}
                >
                    <View style={styles.progressBar}>
                        <View style={[
                            styles.progressFill,
                            { width: `${(rating / 5) * 100}%` }
                        ]}/>
                    </View>

                    {/* Texte dynamique */}
                    <Text
                        ref={textRef}
                        style={[
                            styles.ratingNumber,
                            getTextPosition(),
                        ]}
                        onLayout={() => {
                            textRef.current?.measureInWindow((x, y, width, height) => {
                                setTextLayout({ x, y, width, height });
                            });
                        }}
                    >
                        {rating.toFixed(1)}
                    </Text>
                </View>

            </View>

            <Text style={styles.subtitle}>
                {t('please_select_one_or_more_issues_submit_rating')}
            </Text>

            <View style={styles.gridContainer}>
                {issuePairs.map((pair, index) => (
                    <View key={index} style={styles.row}>
                        {pair.map((issue) => {
                            const isSelected = selectedIssues.includes(issue);
                            return (
                                <TouchableOpacity
                                    key={issue}
                                    style={[
                                        styles.chip,
                                        isSelected && styles.chipSelected
                                    ]}
                                    onPress={() => handleToggleIssue(issue)}
                                >
                                    <Text style={[
                                        styles.chipText,
                                        isSelected && styles.chipTextSelected
                                    ]}>
                                        {issue}
                                    </Text>
                                </TouchableOpacity>
                            )}
                        )}
                    </View>
                ))}

                <TouchableOpacity
                    style={[
                        styles.chip,
                        styles.singleChip,
                        selectedIssues.includes('Pleasant') && styles.chipSelected
                    ]}
                    onPress={() => handleToggleIssue('Pleasant')}
                >
                    <Text style={[
                        styles.chipText,
                        selectedIssues.includes('Pleasant') && styles.chipTextSelected
                    ]}>
                        Pleasant
                    </Text>
                </TouchableOpacity>
            </View>

            <TouchableOpacity
                style={styles.confirmButton}
                onPress={handleConfirm}
            >
                <Text style={styles.confirmButtonText}>Confirm</Text>
            </TouchableOpacity>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.background,
    },
    subtitle: {
        textAlign: 'center',
        fontSize: 18,
        fontWeight: 'medium',
        color: colors.white,
        marginBottom: 25,
        paddingHorizontal: 20,
        fontFamily: 'Montserrat',
    },
    gridContainer: {
        marginHorizontal: 10,
    },
    row: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 12,
    },
    chip: {
        flex: 1,
        paddingVertical: 14,
        borderRadius: 15,
        borderWidth: 1,
        borderColor: colors.background,
        backgroundColor: colors.cardBackground,
        marginHorizontal: 5,
    },
    chipSelected: {
        backgroundColor: colors.primary,
        borderColor: colors.primary,
    },
    chipText: {
        textAlign: 'center',
        color: colors.white,
        fontSize: 16,
        fontWeight: 'regular',
        fontFamily: 'Montserrat',
    },
    chipTextSelected: {
        color: colors.white,
    },
    singleChip: {
        alignSelf: 'center',
        marginTop: 15,
        width: '48%',
    },
    confirmButton: {
        backgroundColor: colors.primary,
        borderRadius: 15,
        paddingVertical: 10,
        marginTop: 35,
        marginHorizontal: 20,
        elevation: 2,
    },
    confirmButtonText: {
        color: colors.white,
        fontSize: 20,
        textAlign: 'center',
        fontWeight: 'bold',
        fontFamily: 'Montserrat',
    },
    ratingSection: {
        alignItems: 'center',
        marginTop: 20,
        marginBottom: 25,
    },
    stars: {
        marginBottom: 6
    },
    // ratingNumber: {
    //     fontSize: 18,
    //     fontWeight: "semibold",
    //     color: colors.yellowRating,
    // },
    // progressWrapper: {
    //     width: '100%',
    //     flexDirection: 'row',
    //     alignItems: 'center',
    //     paddingHorizontal: 20, // Ajustement latéral
    // },
    // progressBar: {
    //     flex: 1,
    //     height: 20,
    //     backgroundColor: colors.white,
    //     borderRadius: 3,
    //     overflow: 'hidden',
    // },
    // progressFill: {
    //     height: '100%',
    //     backgroundColor: colors.yellowRating,
    //     borderRadius: 3,
    // },
    ratingScale: {
        fontSize: 16,
        color: colors.white,
    },




    progressWrapper: {
        width: '100%',
        position: 'relative',
        marginTop: 10,
        height: 20, // Doit correspondre à la hauteur de la barre
    },
    ratingNumber: {
        position: 'absolute',
        top: 20,
        fontSize: 16,
        fontWeight: '600',
        color: colors.yellowRating,
    },
    progressBar: {
        height: 20,
        borderRadius: 4,
        backgroundColor: colors.white,
        overflow: 'hidden',
        marginHorizontal: 20,
    },
    progressFill: {
        height: '100%',
        backgroundColor: colors.yellowRating,
        borderRadius: 3,
    },
});

export default RateSwapScreen;
