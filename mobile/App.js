import React, { useEffect, useState } from 'react';
import { StyleSheet, Text, View, FlatList, SafeAreaView, StatusBar, ActivityIndicator } from 'react-native';
import axios from 'axios';

export default function App() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  // Kendi IP adresini kontrol etmeyi unutma!
  const API_URL = 'http://192.168.1.40:3000/api/products'; 

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const response = await axios.get(API_URL);
      setProducts(response.data);
      setLoading(false);
    } catch (error) {
      console.error("Veri çekme hatası:", error);
      setLoading(false);
    }
  };

  const renderItem = ({ item }) => {
    // Fiyat 0 ise bağış durumunu kontrol et (Hocanın istediği kritik nokta)
    const isDonation = parseFloat(item.price) === 0;

    return (
      <View style={styles.card}>
        <View style={styles.cardHeader}>
          <Text style={styles.title}>{item.title}</Text>
          {/* Bağış Etiketi Mantığı */}
          <Text style={[styles.price, isDonation && styles.donationText]}>
            {isDonation ? "🎁 BAĞIŞ" : `${item.price} TL`}
          </Text>
        </View>
        <Text style={styles.desc}>{item.description}</Text>
        <View style={styles.footer}>
          <Text style={styles.category}>📁 {item.category_name || 'Genel'}</Text>
          {isDonation && <View style={styles.donationBadge}><Text style={styles.badgeText}>Eko-Destek</Text></View>}
        </View>
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" />
      <View style={styles.header}>
        <Text style={styles.headerTitle}>🌿 EcoCampus</Text>
        <Text style={styles.headerSubtitle}>Sürdürülebilir Kampüs Pazaryeri</Text>
      </View>

      {loading ? (
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color="#2e7d32" />
          <Text style={{marginTop: 10, color: '#2e7d32'}}>İlanlar yükleniyor...</Text>
        </View>
      ) : (
        <FlatList
          data={products}
          renderItem={renderItem}
          keyExtractor={item => item.id.toString()}
          contentContainerStyle={styles.list}
          ListEmptyComponent={<Text style={styles.emptyText}>Henüz ilan bulunmuyor.</Text>}
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f7f5' },
  header: { 
    paddingTop: 40, 
    paddingBottom: 20, 
    backgroundColor: '#2e7d32', 
    alignItems: 'center',
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
  },
  headerTitle: { color: '#fff', fontSize: 26, fontWeight: 'bold' },
  headerSubtitle: { color: '#e8f5e9', fontSize: 14, marginTop: 5 },
  loadingContainer: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  list: { padding: 15 },
  card: { 
    backgroundColor: '#fff', 
    padding: 18, 
    borderRadius: 15, 
    marginBottom: 15,
    borderWidth: 1,
    borderColor: '#e0e0e0',
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
  },
  cardHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 },
  title: { fontSize: 17, fontWeight: '700', color: '#333', flex: 1, marginRight: 10 },
  price: { fontSize: 16, fontWeight: 'bold', color: '#2e7d32' },
  donationText: { color: '#e67e22', fontWeight: '900' }, // Bağış turuncu/altın rengi
  desc: { color: '#666', fontSize: 14, lineHeight: 20, marginBottom: 10 },
  footer: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 5 },
  category: { fontSize: 12, color: '#999', fontWeight: '500' },
  donationBadge: { backgroundColor: '#e8f5e9', paddingHorizontal: 8, paddingVertical: 4, borderRadius: 5 },
  badgeText: { color: '#2e7d32', fontSize: 10, fontWeight: 'bold' },
  emptyText: { textAlign: 'center', marginTop: 50, color: '#999', fontSize: 16 }
});