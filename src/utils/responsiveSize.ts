import {Dimensions} from "react-native";

/**
 * Calculates a responsive size based on the window's width, making it adaptable to different screen sizes.
 *
 * @param {number} size - The base size to be adjusted.
 * @returns {number} - The responsive size.
 *
 * @example
 * responsiveSize(10); // Returns adjusted size based on the window width
 */
const windowWidth = Dimensions.get('window').width;
export const responsiveSize = (size: number) => {
    return (windowWidth / 100) * size;
};
