import { View, Text } from 'react-native'
import React from 'react'
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function check() {
    const router = useRouter();
  return (
    <SafeAreaView>
    <View style={{height: '100%', justifyContent: 'center', paddingVertical: 20}}>

      <View style={{ justifyContent: 'center', alignItems: 'center', paddingVertical: 20}}>
        <Text style={{fontSize: 25, fontWeight: 'bold'}}>Cek email kamu!</Text>
        <Text style={{fontSize: 16, textAlign: 'center', marginTop: 10, paddingHorizontal: 20}}>Masukan kode verifikasi yang diterima di email</Text>
      </View>

    <View style={{justifyContent: 'space-between', paddingHorizontal: 40, flexDirection: 'row'}}>
      <View style={{borderColor: '#ccc', borderWidth: 1, marginTop: 10, paddingHorizontal: 30, paddingVertical: 15, borderRadius: 10}}><Text>-</Text></View>
      <View style={{borderColor: '#ccc', borderWidth: 1, marginTop: 10, paddingHorizontal: 30, paddingVertical: 15, borderRadius: 10}}><Text>-</Text></View>
      <View style={{borderColor: '#ccc', borderWidth: 1, marginTop: 10, paddingHorizontal: 30, paddingVertical: 15, borderRadius: 10}}><Text>-</Text></View>
      <View style={{borderColor: '#ccc', borderWidth: 1, marginTop: 10, paddingHorizontal: 30, paddingVertical: 15, borderRadius: 10}}><Text>-</Text></View>
    </View>

    <View>
        <Text style={{backgroundColor: '#0186FF', color: 'white', textAlign: 'center', padding: 15, borderRadius: 10, marginTop: 30, marginHorizontal: 20, fontSize: 16, fontWeight: 'bold'}} onPress={() => router.push('/survey')}>Lanjut</Text>
    </View>

    </View>
    </SafeAreaView>
  )
}