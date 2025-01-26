import {Dimensions, useWindowDimensions} from 'react-native';

//export const { width } = Dimensions.get('window');
//export const { width } = useWindowDimensions();
export const windowWidth = Dimensions.get('window').width;
export const windowHeight = Dimensions.get('window').height;

