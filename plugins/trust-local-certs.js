const { withAndroidManifest, AndroidConfig, withDangerousMod } = require('@expo/config-plugins');
const fs = require('fs');
const path = require('path');

const withTrustLocalCerts = config => {
    return withAndroidManifest(config, async config => {
        // Ajoutez l'attribut android:networkSecurityConfig
        const mainApplication = AndroidConfig.Manifest.getMainApplication(config.modResults);
        mainApplication.$['android:networkSecurityConfig'] = '@xml/network_security_config';
        return config;
    });
};

// Plugin pour copier le fichier XML dans le dossier res/xml
const withNetworkSecurityConfig = config => {
    return withDangerousMod(config, [
        'android',
        async config => {
            const projectRoot = config.modRequest.projectRoot;
            const resDir = path.join(projectRoot, 'android', 'app', 'src', 'main', 'res', 'xml');
            if (!fs.existsSync(resDir)) {
                fs.mkdirSync(resDir, { recursive: true });
            }
            const targetPath = path.join(resDir, 'network_security_config.xml');
            const pluginXMLPath = path.join(__dirname, 'network_security_config.xml');
            fs.copyFileSync(pluginXMLPath, targetPath);
            return config;
        },
    ]);
};

module.exports = config => {
    config = withTrustLocalCerts(config);
    config = withNetworkSecurityConfig(config);
    return config;
};
