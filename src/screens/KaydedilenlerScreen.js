import React, { useCallback, useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { kayitliKisileriGetir } from '../utils/storage';

export default function KaydedilenlerScreen({ navigation }) {
  const [kisiler, setKisiler] = useState([]);
  const [yukleniyor, setYukleniyor] = useState(true);

  useFocusEffect(
    useCallback(() => {
      let aktif = true;

      const kayitlariYukle = async () => {
        setYukleniyor(true);
        const kayitlar = await kayitliKisileriGetir();
        if (aktif) {
          setKisiler(kayitlar);
          setYukleniyor(false);
        }
      };

      kayitlariYukle();
      return () => {
        aktif = false;
      };
    }, [])
  );

  const kisiSatiriRender = ({ item }) => (
    <TouchableOpacity
      style={styles.kart}
      onPress={() => navigation.navigate('Detay', { kisi: item })}
      accessibilityRole="button"
      accessibilityLabel={`${item.name.first} ${item.name.last}, kişi detayını aç`}
    >
      <Image source={{ uri: item.picture.thumbnail }} style={styles.avatar} />
      <View style={styles.bilgiAlani}>
        <Text style={styles.adSoyad}>
          {item.name.first} {item.name.last}
        </Text>
        <Text style={styles.sehir}>{item.location.city}</Text>
      </View>
    </TouchableOpacity>
  );

  if (yukleniyor) {
    return (
      <View style={styles.merkez}>
        <ActivityIndicator size="large" color="#007AFF" />
        <Text style={styles.bilgiMetni}>Kaydedilen kişiler yükleniyor...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={kisiler}
        keyExtractor={(item) => item.login.uuid}
        renderItem={kisiSatiriRender}
        contentContainerStyle={kisiler.length ? styles.listeIcerik : styles.bosListe}
        ListEmptyComponent={
          <Text style={styles.bilgiMetni}>Henüz kaydedilmiş kişi yok.</Text>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F6FA',
    paddingHorizontal: 12,
    paddingTop: 10,
  },
  merkez: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F5F6FA',
  },
  bilgiMetni: {
    marginTop: 8,
    color: '#666',
    fontSize: 15,
    textAlign: 'center',
  },
  listeIcerik: {
    paddingBottom: 20,
  },
  bosListe: {
    flexGrow: 1,
    justifyContent: 'center',
  },
  kart: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFF',
    padding: 12,
    borderRadius: 10,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: '#EAEAEA',
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    marginRight: 12,
  },
  bilgiAlani: {
    flex: 1,
  },
  adSoyad: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111',
  },
  sehir: {
    fontSize: 14,
    color: '#666',
    marginTop: 2,
  },
});
