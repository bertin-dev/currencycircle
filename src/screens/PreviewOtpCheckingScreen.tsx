import React from "react";
import VerificationComponent from "../components/VerificationComponent";
import {useTranslation} from "react-i18next";

const PreviewOtpCheckingScreen = ({navigation}: { navigation: any }) => {
    const {t} = useTranslation();
    return (
        <VerificationComponent
            title={t('verification')}
            description={[
                t('thank_you_for_verifying_your_phone_number'),
                t('It_will_take_up_to_2_hours_for_us_to_complete_your_registration_and_send_you_confirmation_email'),
                t('in_the_meantime_feel_free_to_explore_the_app_in_preparation_for_your_first_swap')
            ]}
            buttonText={t('explore')}
            onPressButton={() => navigation.navigate('Login')}
            illustration={require("../../assets/images/img-otp-check.png")}
        />
    );
};


export default PreviewOtpCheckingScreen;
