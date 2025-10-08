import React, { useState, useEffect } from 'react';
import { SafeAreaView, StyleSheet, FlatList, Text, View, Image, ActivityIndicator, TouchableOpacity, ScrollView } from 'react-native';
import { createStackNavigator } from "@react-navigation/stack";
import { NavigationContainer } from "@react-navigation/native";

// Chiave API (dalle slide)
const API_KEY = 'ef690a9228b84bfd977894b1cc166261'; 
// URL di base per le richieste (non include la categoria)
const BASE_URL = `https://newsapi.org/v2/top-headlines?country=us&apiKey=${API_KEY}`;

// Componente per la lista delle notizie
const NewsListScreen = ({ navigation }) => {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [category, setCategory] = useState('general'); // Stato per la categoria

  // Funzione per ottenere le notizie dall’API
  const fetchNews = async () => {
    try {
      // Aggiunge dinamicamente la categoria all'URL di base
      const response = await fetch(`${BASE_URL}&category=${category}`); 
      const json = await response.json();
      setArticles(json.articles);
      setLoading(false);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    fetchNews(); // Chiamata iniziale o al cambio di categoria
  }, [category]);

  // Funzione per renderizzare ogni notizia
  const renderItem = ({ item }) => (
    <TouchableOpacity
      // Naviga verso lo schermo 'NewsDetails' passando l'articolo come parametro
      onPress={() => navigation.navigate('NewsDetails', { article: item })} 
      style={styles.articleContainer}
    >
      <Image source={{ uri: item.urlToImage }} style={styles.articleImage} />
      
      <View style={styles.articleContent}>
        <Text style={styles.articleTitle}>{item.title}</Text>
        <Text style={styles.articleDescription}>
          {item.description ? item.description : 'No description available'}
        </Text>
      </View>
    </TouchableOpacity>
  );

  // Mostrare un caricamento finché i dati non sono stati recuperati
  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#0000ff" />
        <Text>Caricamento delle notizie...</Text>
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      {/* Menu categorie */}
      <ScrollView horizontal style={styles.categoryMenu}>
        {['general', 'business', 'entertainment', 'health', 'science', 'sports', 'technology'].map((cat) => (
          <TouchableOpacity
            key={cat}
            style={[
              styles.categoryButton,
              category === cat ? styles.categoryButtonActive : null,
            ]}
            onPress={() => {
              setLoading(true); // Imposta il caricamento a true prima di cambiare
              setCategory(cat); // Cambia la categoria, triggerando useEffect
            }}
          >
            <Text
              style={[
                styles.categoryText,
                category === cat ? styles.categoryTextActive : null,
              ]}
            >
              {cat.charAt(0).toUpperCase() + cat.slice(1)}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      <FlatList
        data={articles}
        keyExtractor={(item) => item.url}
        renderItem={renderItem}
      />
    </SafeAreaView>
  );
};

// Componente per il dettaglio della notizia
const NewsDetailScreen = ({ route }) => {
  const { article } = route.params;

  return (
    <SafeAreaView style={styles.container}>
      <Image source={{ uri: article.urlToImage }} style={styles.detailImage} />
      <View style={styles.detailContent}>
        <Text style={styles.detailTitle}>{article.title}</Text>
        <Text style={styles.detailDescription}>{article.content}</Text>
      </View>
    </SafeAreaView>
  );
};

const Stack = createStackNavigator();

// Componente App che gestisce la navigazione
const App = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen 
          name="NewsList" 
          component={NewsListScreen} 
          options={{ title: 'Notizie' }} 
        />
        <Stack.Screen 
          name="NewsDetails" 
          component={NewsDetailScreen} 
          options={{ title: 'Dettaglio Notizia' }} 
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

// Nuovo Stylesheet Completo
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f0f0f0',
  },
  articleContainer: {
    flexDirection: 'row',
    margin: 10,
    padding: 10,
    backgroundColor: '#fff',
    borderRadius: 10,
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 5,
    elevation: 3,
  },
  articleImage: {
    width: 100,
    height: 100,
    borderRadius: 10,
    marginRight: 10,
  },
  articleContent: {
    flex: 1,
    justifyContent: 'center',
  },
  articleTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 5,
  },
  articleDescription: {
    fontSize: 14,
    color: '#666',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  // Stili aggiunti per il menu categorie
  categoryMenu: {
    flexDirection: 'row',
    paddingVertical: 10,
    paddingHorizontal: 5,
    backgroundColor: '#fff',
  },
  categoryButton: {
    padding: 10,
    backgroundColor: '#e0e0e0',
    borderRadius: 20,
    marginHorizontal: 5,
  },
  categoryButtonActive: {
    backgroundColor: '#007BFF',
  },
  categoryText: {
    fontSize: 16,
    color: '#333',
  },
  categoryTextActive: {
    color: '#fff',
  },
  // Stili aggiunti per la pagina di dettaglio
  detailImage: {
    width: '100%',
    height: 200,
  },
  detailContent: {
    padding: 20,
  },
  detailTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  detailDescription: {
    fontSize: 16,
    color: '#666',
  },
});

export default App;