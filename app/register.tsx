import {
  View,
  Text,
  Image,
  TextInput,
  TouchableOpacity,
  Alert,
} from 'react-native'
import React, { useState } from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import { useRouter } from 'expo-router'

export default function Register() {
  const router = useRouter()
  const [email, setEmail] = useState('')

  // VALIDASI
  const isEmailValid = email.trim().endsWith('@gmail.com')
  const isValid = isEmailValid

  const emailBorder =
    email.length === 0 ? '#ccc' : isEmailValid ? 'green' : 'red'

  return (
    <SafeAreaView>
      <View style={{ height: '100%', justifyContent: 'space-evenly', paddingVertical: 20 }}>

        {/* LOGO + FORM */}
        <View>
          <Image
            source={require('@/assets/images/techex.png')}
            style={{ width: 200, height: 200, alignSelf: 'center' }}
            resizeMode="contain"
          />

          <TextInput
            placeholder="Email"
            value={email}
            onChangeText={setEmail}
            autoCapitalize="none"
            style={{
              borderWidth: 1,
              borderColor: emailBorder,
              padding: 10,
              borderRadius: 5,
              marginHorizontal: 20,
            }}
          />

          {/* BUTTON REGISTER */}
          <TouchableOpacity
            disabled={!isValid}
            onPress={() => router.push('/check')}
          >
            <Text
              style={{
                backgroundColor: isValid ? '#0186FF' : '#D1D5DB',
                color: 'white',
                textAlign: 'center',
                padding: 15,
                borderRadius: 10,
                marginTop: 30,
                marginHorizontal: 20,
                fontSize: 16,
                fontWeight: 'bold',
              }}
            >
              Register
            </Text>
          </TouchableOpacity>
        </View>

        {/* SOSIAL REGISTER */}
        <View>
          <Text style={{ textAlign: 'center', fontSize: 14 }}>
            Atau mau masuk melalui?
          </Text>

          <View
            style={{
              height: 1,
              backgroundColor: '#8080808C',
              marginTop: 15,
              marginHorizontal: 50,
            }}
          />

          {/* GOOGLE */}
          <TouchableOpacity
            onPress={() => Alert.alert('Info', 'Register Google belum tersedia')}
            style={{ marginTop: 15, marginHorizontal: 50 }}
          >
            <View style={{ justifyContent: 'center' }}>
              <Image
                source={require('@/assets/images/wa.png')}
                style={{ width: 20, height: 20, position: 'absolute', left: 20 }}
                resizeMode="contain"
              />
              <Text
                style={{
                  textAlign: 'center',
                  fontSize: 14,
                  borderColor: '#ccc',
                  borderWidth: 1,
                  padding: 10,
                  borderRadius: 10,
                }}
              >
                Masuk dengan Google
              </Text>
            </View>
          </TouchableOpacity>

          {/* FACEBOOK */}
          <TouchableOpacity
            onPress={() => Alert.alert('Info', 'Register Facebook belum tersedia')}
            style={{ marginTop: 15, marginHorizontal: 50 }}
          >
            <View style={{ justifyContent: 'center' }}>
              <Image
                source={require('@/assets/images/fb.png')}
                style={{ width: 20, height: 20, position: 'absolute', left: 20 }}
                resizeMode="contain"
              />
              <Text
                style={{
                  textAlign: 'center',
                  fontSize: 14,
                  borderColor: '#ccc',
                  borderWidth: 1,
                  padding: 10,
                  borderRadius: 10,
                }}
              >
                Masuk dengan Facebook
              </Text>
            </View>
          </TouchableOpacity>
        </View>

      </View>
    </SafeAreaView>
  )
}
