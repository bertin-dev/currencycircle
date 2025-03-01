export interface SearchBarProps {
    placeholder?: string;
    value: string;
    onChangeText: (text: string) => void;
    onIconPress?: () => void;
    showNotificationIcon?: boolean; // Permet d'activer ou désactiver l'icône de notification
}
