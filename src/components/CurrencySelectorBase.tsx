import React, {useEffect, useState} from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet, ActivityIndicator } from 'react-native';
import {useNavigation, NavigationProp, useRoute, RouteProp} from '@react-navigation/native';
import {Currency} from "../models/currency";
import {useAuthContext} from "../store/AuthContext";
import ShimmerPlaceholder from "react-native-shimmer-placeholder";
import LinearGradient from "expo-linear-gradient";
import {useCustomFonts} from "../hooks/useCustomFonts";
import colors from "../styles/colors";
import SearchBarComponent from "./SearchBarComponent";
import CountryFlag from "react-native-country-flag";
import {useTranslation} from "react-i18next";
import { SafeAreaView } from "react-native-safe-area-context";
import HeaderWithArrowLeftComponent from "./HeaderWithArrowLeftComponent";


/**
 * A component that displays a list of currencies, allows the user to search for them,
 * and select one to proceed with the action (e.g., deposit).
 * It fetches the currencies from an API, displays them with relevant flags and details,
 * and supports pagination and local search functionality.
 *
 * @component
 * @param {Object} props - The properties for the CurrencySelectorBase component.
 * @param {string} props.title - The title of the screen, displayed in the header.
 *
 * @returns {JSX.Element} A screen allowing the user to select a currency, with search and pagination features.
 *
 * @example
 * <CurrencySelectorBase title="Select Currency" />
 */

type RootStackParamList = {
  CurrencySelectorBase: { type?: string };
};

type CurrencySelectorBaseRouteProp = RouteProp<RootStackParamList, 'CurrencySelectorBase'>;
const CurrencySelectorBase: React.FC = () => {
  const navigation = useNavigation<NavigationProp<RootStackParamList>>();
  const route = useRoute<CurrencySelectorBaseRouteProp>();
  const { type } = route.params || {}; // Récupérer le paramètre "type"
  const fontsLoaded = useCustomFonts();
  const {t} = useTranslation();
  const [search, setSearch] = useState('');
  const [currencies, setCurrencies] = useState<Currency[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const {userToken, currencyData, onSelectCurrency} = useAuthContext();
  const { getName } = require('country-list');
  if (!fontsLoaded) {
    return null;
  }
  // États locaux pour la liste et la pagination
  const [isLoadingMore, setIsLoadingMore] = useState(false);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [filteredCurrencies, setFilteredCurrencies] = useState<Currency[]>([]);

  // Charger les devises initiales depuis l'API
  const loadCurrencies = async (pageNumber: number = 1) => {
    if (isLoadingMore || (pageNumber > 1 && !hasMore)) return;

    try {
      if (pageNumber === 1) setIsLoading(true);
      else setIsLoadingMore(true);
      const transformedCurrencyData: Currency[] = Object.keys(currencyData).map((currency) => ({
        [currency]: 0, // Chaque clé est une devise, et sa valeur est un nombre (par défaut 0 ici)
      })).filter(Boolean);

      setCurrencies((prevCurrencies) =>
          pageNumber === 1 ? transformedCurrencyData : [...prevCurrencies, ...transformedCurrencyData]
      );

      setHasMore(transformedCurrencyData.length > 0);
      setPage(pageNumber);
    } catch (error) {
      console.error( t('error_retrieving_currencies') + ' :', error);
    } finally {
      if (pageNumber === 1) setIsLoading(false);
      else setIsLoadingMore(false);
    }
  };

  useEffect(() => {
    if (userToken) loadCurrencies(1);
  }, [userToken]);

  // Filtrer localement les devises
  useEffect(() => {
    if (!search.trim()) {
      // Si la recherche est vide, afficher la liste complète
      setFilteredCurrencies(currencies);
    } else {
      // Filtrer les devises correspondantes
      const filtered = currencies.filter((currencyObj) => {
        const currency = Object.keys(currencyObj)[0]; // Récupérer la clé (ex: "USD")
        const name = getName(currency.slice(0, 2))?.toUpperCase();

        return name?.includes(search.toUpperCase()) || currency.includes(search.toUpperCase());
      });

      // Supprimer les doublons
      const uniqueFiltered = Array.from(new Set(filtered.map((item) => item.currency))).map((id) =>
          filtered.find((item) => item.currency === id)
      ) as Currency[];

      setFilteredCurrencies(uniqueFiltered);
    }
  }, [search, currencies]);

  const handleSelectCurrency = (selectedCurrency: Currency) => {
    onSelectCurrency(selectedCurrency, type); // Envoyer la clé (devise) uniquement
    navigation.goBack();
  };

  const CurrencyItem: React.FC<{ item: Currency }> = React.memo(({ item }) => {
    const currency = Object.keys(item)[0]; // Récupérer la clé
    return (
        <TouchableOpacity style={styles.itemContainer} onPress={() => handleSelectCurrency(item)}>
          <CountryFlag style={styles.flagIcon} isoCode={currency.slice(0, 2)} size={20} />
          <View style={styles.textContainer}>
            <Text style={styles.currencyName}>{currency}</Text>
            <Text style={styles.currencySymbol}>{getName(currency.slice(0, 2))}</Text>
          </View>
        </TouchableOpacity>
    );
  });


  const renderCurrencyItem = ({ item }: { item: Currency }) => (
      <CurrencyItem item={item} />
  );

  if (!fontsLoaded) {
    return null;
  }

  return (
      <SafeAreaView style={styles.container} edges={["left", "right"]}>
        <HeaderWithArrowLeftComponent
            navigation={navigation}
            title={t('currency')}
        />
        <SearchBarComponent
            placeholder={t('search_currency')}
            value={search}
            onChangeText={setSearch}
        />
        {isLoading ? (
            <View>
              {[...Array(50)].map((_, index) => (
                  <ShimmerPlaceholder
                      key={index}
                      style={[{ height: 60, marginBottom: 10, width: '100%'}]}
                      shimmerStyle={{borderRadius: 5}}
                      LinearGradient={LinearGradient as any}
                  />
              ))}
            </View>
        ) : (
            <FlatList
                data={filteredCurrencies}
                renderItem={renderCurrencyItem}
                keyExtractor={(item, index) => index.toString()}
                //onEndReached={() => hasMore && !isLoadingMore && loadCurrencies(page + 1)} // scroll infini
                onEndReachedThreshold={0.5}
                ListFooterComponent={
                  isLoadingMore ? <ActivityIndicator style={styles.loader} size="small" color="#333" /> : null
                }
                initialNumToRender={10}
                removeClippedSubviews={false}
            />
        )}
      </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.white,
    paddingHorizontal: 25,
  },
  itemContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: colors.white1,
  },
  flagIcon: {
    width: 40,
    height: 40,
    marginRight: 10,
    borderRadius: 20,
  },
  cryptoIcon: {
    width: 40,
    height: 40,
    marginRight: 10,
    borderRadius: 20,
  },
  textContainer: {
    flex: 1,
  },
  currencyName: {
    fontSize: 16,
    fontWeight: '600',
  },
  currencySymbol: {
    fontSize: 14,
    color: colors.gray8,
  },
  loader: {
    marginTop: 50,
  },
});

export default CurrencySelectorBase;
