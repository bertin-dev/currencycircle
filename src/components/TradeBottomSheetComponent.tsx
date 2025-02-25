import React, {useCallback, useMemo, useRef} from 'react';
import {View, Text, TouchableOpacity, StyleSheet, Platform} from 'react-native';
import BottomSheet, {BottomSheetBackdrop, BottomSheetView} from '@gorhom/bottom-sheet';
import colors from "../styles/colors";
import {useTranslation} from "react-i18next";

interface TradeBottomSheetProps {
    trade: any;
    sheetRef: any;
    handleConfirmTrade: () => void
}

const TradeBottomSheetComponent: React.FC<TradeBottomSheetProps> = ({ trade, sheetRef, handleConfirmTrade }) => {
    const snapPoints = useMemo(() => ['30%'], []);
    const {t} = useTranslation();
    const renderBackDrop = useCallback(
        (props: any) => <BottomSheetBackdrop appearsOnIndex={0} disappearsOnIndex={-1} {...props}/>,
        []
    );
    return (
        <BottomSheet
            ref={sheetRef}
            index={-1}
            snapPoints={snapPoints}
            enablePanDownToClose={true}
            backdropComponent={renderBackDrop}
            backgroundStyle={styles.containerBottomSheet}
            /*handleIndicatorStyle={{ backgroundColor: colors.red2 }}*/
        >
            <BottomSheetView>
                {trade && (
                    <View style={styles.containerBottomSheetView}>
                        {/* Message d'information */}
                        <Text style={styles.informationContainer}>
                            {trade.username ?? "Bertin"} sera notifié de votre intérêt. Si {trade.username ??  "Bertin"} accepte,
                            vos frais de match seront de <Text style={{ fontWeight: 'bold' }}>${trade.fee ?? 6}</Text>
                        </Text>

                        {/* Boutons */}
                        <View style={{ flexDirection: 'row', marginTop: 20, }}>
                            <TouchableOpacity
                                style={[styles.buttonContainer, {marginRight: 5}]}
                                onPress={handleConfirmTrade}>
                                <Text style={[styles.buttonTextStyle, {color: colors.white}]}>{t('yes')}</Text>
                            </TouchableOpacity>

                            <TouchableOpacity
                                style={[styles.buttonContainer, {backgroundColor: colors.gray2, marginLeft: 5}]}
                                onPress={() =>  sheetRef.current?.close()}>
                                <Text style={styles.buttonTextStyle}>{t('cancel')}</Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                )}
            </BottomSheetView>
        </BottomSheet>
    );
};


const styles = StyleSheet.create({
    containerBottomSheet: {
        borderRadius: 50,
        backgroundColor: colors.white
    },
    containerBottomSheetView: {
        paddingHorizontal: 35,
        paddingVertical: 10,
        alignItems: 'center'
    },
    informationContainer: {
        textAlign: 'center',
        marginTop: 10,
        fontSize: 18,
        fontWeight: "medium",
        fontFamily: 'Montserrat'
    },
    buttonContainer: {
        backgroundColor: colors.primary,
        paddingVertical: 12,
        borderRadius: 15,
        width: '45%',
        alignItems: 'center'
    },
    buttonTextStyle: {
        color: colors.red2,
        fontSize: 20,
        fontWeight: 'semibold',
        fontFamily: 'Montserrat'
    }
});

export default TradeBottomSheetComponent;
