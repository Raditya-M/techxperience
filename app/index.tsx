import { View, Text, TouchableOpacity, Image } from 'react-native'
import React from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import { useRouter } from 'expo-router';

export default function index() {
    const router = useRouter();

  return (
    <SafeAreaView>
      <View style={{height: '100%', justifyContent: 'space-between', paddingVertical: 20}}>
        
        <View style={{justifyContent: 'center', alignItems: 'center', marginTop: 100}}>
            <Image source={require('@/assets/images/techex.png')} style={{width: '90%', height: 200}} resizeMode='contain' />
        </View>

        <View style={{justifyContent: 'center', alignItems: 'center', marginTop: 20}}>
            <Text style={{fontSize: 24, fontWeight: 'bold', textAlign: 'center'}}>Belajar Technology {"\n"} & Dapatkan Pengalamannya</Text>
            <Text style={{fontSize: 16, textAlign: 'center', marginTop: 10, paddingHorizontal: 20}}>Belajar di Techxperience ini kamu dapat belajar berbagai bidang teknologi seperti pemrograman, desain grafis, dan jaringan.</Text>
        </View>

        <View>
            <TouchableOpacity style={{backgroundColor: '#2EECAE', padding: 15, borderRadius: 10, marginTop: 30, marginHorizontal: 20}} onPress={() => router.push('/(tabs)')}>
                <Text style={{color: 'white', textAlign: 'center', fontSize: 16, fontWeight: 'bold'}}>Mulai Belajar Sekarang</Text>
            </TouchableOpacity>
            <TouchableOpacity style={{backgroundColor: '#0186FF', padding: 15, borderRadius: 10, marginTop: 15, marginHorizontal: 20}} onPress={() => router.push('/login')}>
                <Text style={{color: 'white', textAlign: 'center', fontSize: 16, fontWeight: 'bold'}}>Masuk</Text>
            </TouchableOpacity>
            <Text style={{textAlign: 'center', marginTop: 5, fontSize: 14}}>#Dari 1 Baris Pertama, Sampai 1 Project Pertama</Text>
        </View>

      </View>
    </SafeAreaView>
  )
}