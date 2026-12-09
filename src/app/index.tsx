// นำข้า UI
import { StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";
// นำเข้า useState
import { useState } from "react";
// พื้นที่สามเหลี่ยม = 1/2 * ฐาน * สูง
//output.      = 1/2 * input1 * input2
import { useRouter } from "expo-router";

export default function Index() {
  const router = useRouter()
  //. ชื่ิอสเตต, ไกำหนดค่าสเตต       ค่าเริ่มต้น
  const [base, setBase] = useState('')
  const [height, useHeight] = useState('')
  const [area, setArea] = useState(0)
  function calculateArea(){
    const b = parseFloat(base)
    const h = parseFloat(height)
    setArea(b * h * 0.5)
  }

  return (
    <View style={styles.container}>
      <Text style={{fontSize: 24,
        margin:34
      }}>คำนวนพื้นที่สามเหลี่ยม</Text>
      
      <Text style={{fontSize: 16}}>ความยาวฐาน {base} เมตร ความสูง {height} เมตร</Text>
      <Text>พื้นที่สามเหลี่ยมเท่ากับ {area} ตรางเมตร</Text>

      <Text> ความยาวฐาน </Text>
      <TextInput
        style={styles.input}
        placeholder="กรอกความยาวฐาน"
        placeholderTextColor="#898989"
        value={base}
        onChangeText={setBase}
        />

      <Text> ความสูง </Text>
      <TextInput
       style={styles.input}
       placeholder="กรอกความสูง"
       placeholderTextColor= "#898989"
       value={height}
       onChangeText={useHeight}
       />

       {/* ปุ่ม */}
       <TouchableOpacity 
       style={styles.Bottom}
       onPress={calculateArea}>
        <Text>คำนวน</Text>
       </TouchableOpacity>

      <TouchableOpacity 
        style={{
          backgroundColor : "#c9c9c9",
          padding: 12,
          borderRadius: 5,
          margin: 10,
        }}
        onPress={() => router.push("/page2")}>
        <Text> หน้าที่ 2</Text>
      </TouchableOpacity>
       

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  input:{
    backgroundColor: "#dddddd",
    padding: 10,
    width: 250,
    borderRadius: 8,
    borderColor: "#717171",
    borderWidth: 1,
    margin: 10,
  },
  Bottom:{
    backgroundColor: "#88b584",
    padding: 12,
    borderRadius: 5,
    margin: 10,
  }
});
