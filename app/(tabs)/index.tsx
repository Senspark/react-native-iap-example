import {
  useIAP
} from 'expo-iap';
import React, { useEffect, useState } from 'react';
import { ActivityIndicator, ScrollView, StyleSheet, Text, View } from 'react-native';

const iapSku = 'com.senspark.spiro.meditation_pack';
const subscriptionSku = 'sub_weekly';
const ALL_PRODUCT_IDS = [iapSku, subscriptionSku];

function App() {
  const {
    connected,
    products: fetchedProducts,
    subscriptions: fetchedSubscriptions,
    fetchProducts
  } = useIAP();

  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    console.log('[IAP Demo] useEffect - connected:', connected);
    if (connected) {
      console.log('[IAP Demo] Connection established. Fetching products and subscriptions...');
      setIsLoading(false);
      
      fetchProducts({ skus: ALL_PRODUCT_IDS, type: 'all' })
        .catch((e: any) => {
          setError(e.message);
          console.error('[IAP Demo] fetchProducts error:', e);
        });
    } else {
      setIsLoading(true);
      setError(null);
    }
  }, [connected, fetchProducts]);

  
  if (!connected || isLoading) {
    return (
      <View style={styles.container}>
        <ActivityIndicator size="large" color="#0000ff" />
        <Text style={styles.title}>Connecting to Store...</Text>
        {error && <Text style={styles.errorText}>Error: {error}</Text>}
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>IAP Demo</Text>
      <Text>Connected: {connected ? 'Yes' : 'No'}</Text>

      {error && <Text style={styles.errorText}>Error: {error}</Text>}

      <View style={styles.section}>
        <Text style={styles.subtitle}>Products (In-App)</Text>
        {fetchedProducts.length === 0 ? (
          <Text>No in-app products found for {iapSku}</Text>
        ) : (
          fetchedProducts.map((product) => (
            <View key={product.id} style={styles.productCard}>
              <Text style={styles.productTitle}>{product.title}</Text>
              <Text style={styles.productDescription}>{product.description}</Text>
              <Text style={styles.productPrice}>{product.displayPrice}</Text>
              <Text>Product ID: {product.id}</Text>
            </View>
          ))
        )}
      </View>

      <View style={styles.section}>
        <Text style={styles.subtitle}>Subscriptions</Text>
        {fetchedSubscriptions.length === 0 ? (
          <Text>No subscriptions found for {subscriptionSku}</Text>
        ) : (
          fetchedSubscriptions.map((subscription) => (
            <View key={subscription.id} style={styles.productCard}>
              <Text style={styles.productTitle}>{subscription.title}</Text>
              <Text style={styles.productDescription}>{subscription.description}</Text>
              <Text style={styles.productPrice}>{subscription.displayPrice}</Text>
              <Text>Product ID: {subscription.id}</Text>
            </View>
          ))
        )}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#f5f5f5',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginTop: 10,
    marginBottom: 10,
  },
  section: {
    marginBottom: 20,
  },
  productCard: {
    backgroundColor: 'white',
    borderRadius: 8,
    padding: 15,
    marginBottom: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  productTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 4,
  },
  productDescription: {
    fontSize: 14,
    color: '#666',
    marginBottom: 8,
  },
  productPrice: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#007AFF',
    marginBottom: 8,
  },
  errorText: {
    color: 'red',
    marginTop: 10,
    textAlign: 'center',
  },
});

export default App;
