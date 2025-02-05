import React from "react";
import VerificationComponent from "../components/VerificationComponent";
import {useTranslation} from "react-i18next";

const YourVerifiedScreen = ({navigation}: { navigation: any }) => {
    const {t} = useTranslation();
    return (
        <VerificationComponent
            title={t('your_verified')}
            description={[
                t('please_top_up_your_wallet_to'),
                t('cover_match_fees'),
                t('happy_swapping')
            ]}
            buttonText={t('explore')}
            onPressButton={() => navigation.navigate('Login')}
            illustration={require("../../assets/images/img-verified.png")}
        />
    );
};


export default YourVerifiedScreen;
