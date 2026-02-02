import { View, Text } from 'react-native'
import React from 'react'
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function survey() {
    const router = useRouter();

  return (
    <SafeAreaView>
    <View style={{height: '100%', justifyContent: 'space-between', paddingVertical: 20}}>

    <View>
      <Text style={{fontSize: 16, textAlign: 'center', marginTop: 10, paddingHorizontal: 20}}>Bagaimana kamu tahu tentang Techxperience?</Text>
      <View style={{ flexDirection: 'column', justifyContent: 'center', marginTop: 30 }}>
        <View style={{borderColor: '#ccc', borderWidth: 1, marginTop: 10, padding: 15, borderRadius: 10, marginHorizontal: 20, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
            <Text>Co-Founders</Text>
            <View style={{ borderColor: '#ccc', borderWidth: 1, padding: 15, borderRadius: 20, marginHorizontal: 5 }} />
        </View>
        <View style={{borderColor: '#ccc', borderWidth: 1, marginTop: 10, padding: 15, borderRadius: 10, marginHorizontal: 20, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
            <Text>Instagram</Text>
            <View style={{ borderColor: '#ccc', borderWidth: 1, padding: 15, borderRadius: 20, marginHorizontal: 5 }} />
        </View>
        <View style={{borderColor: '#ccc', borderWidth: 1, marginTop: 10, padding: 15, borderRadius: 10, marginHorizontal: 20, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
            <Text>TikTok</Text>
            <View style={{ borderColor: '#ccc', borderWidth: 1, padding: 15, borderRadius: 20, marginHorizontal: 5 }} />
        </View>
        <View style={{borderColor: '#ccc', borderWidth: 1, marginTop: 10, padding: 15, borderRadius: 10, marginHorizontal: 20, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
            <Text>Youtube</Text>
            <View style={{ borderColor: '#ccc', borderWidth: 1, padding: 15, borderRadius: 20, marginHorizontal: 5 }} />
        </View>
        <View style={{borderColor: '#ccc', borderWidth: 1, marginTop: 10, padding: 15, borderRadius: 10, marginHorizontal: 20, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
            <Text>Website</Text>
            <View style={{ borderColor: '#ccc', borderWidth: 1, padding: 15, borderRadius: 20, marginHorizontal: 5 }} />
        </View>
        <View style={{borderColor: '#ccc', borderWidth: 1, marginTop: 10, padding: 15, borderRadius: 10, marginHorizontal: 20, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
            <Text>Lainnya</Text>
            <View style={{ borderColor: '#ccc', borderWidth: 1, padding: 15, borderRadius: 20, marginHorizontal: 5 }} />
        </View>
      </View>
    </View>

    <View>
        <Text style={{backgroundColor: '#0186FF', color: 'white', textAlign: 'center', padding: 15, borderRadius: 10, marginTop: 30, marginHorizontal: 20, fontSize: 16, fontWeight: 'bold'}} onPress={() => router.push('/(tabs)')}>Selesai</Text>
    </View>

    </View>
    </SafeAreaView>
  )
}