// นำเข้า UI
import { StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";
// นำเข้า useState
import { useState } from "react";
// พื้นที่ผิวทรงกลม = 4 * π * รัศมี^2
import { useRouter } from "expo-router";

export default function Page2() {
  const router = useRouter();
  const [radius, setRadius] = useState("");
  const [area, setArea] = useState(0);

  function calculateArea() {
    const r = parseFloat(radius);
    if (isNaN(r)) {
      setArea(0);
      return;
    }
    setArea(4 * Math.PI * r * r);
  }

  return (
    <View style={styles.container}>
      <Text style={{ fontSize: 24, margin: 34 }}>คำนวณพื้นที่ผิวทรงกลม</Text>

      <Text style={{ fontSize: 16 }}>รัศมี {radius} เมตร</Text>
      <Text>พื้นที่ผิวทรงกลมเท่ากับ {area.toFixed(2)} ตารางเมตร</Text>

      <Text> รัศมี </Text>
      <TextInput
        style={styles.input}
        placeholder="กรอกความยาวรัศมี"
        placeholderTextColor="#898989"
        keyboardType="numeric"
        value={radius}
        onChangeText={setRadius}
      />

      {/* ปุ่ม */}
      <TouchableOpacity style={styles.Bottom} onPress={calculateArea}>
        <Text>คำนวณ</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={{
          backgroundColor: "#c9c9c9",
          padding: 12,
          borderRadius: 5,
          margin: 10,
        }}
        onPress={() => router.back()}
      >
        <Text> กลับหน้าแรก</Text>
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
  input: {
    backgroundColor: "#dddddd",
    padding: 10,
    width: 250,
    borderRadius: 8,
    borderColor: "#717171",
    borderWidth: 1,
    margin: 10,
  },
  Bottom: {
    backgroundColor: "#88b584",
    padding: 12,
    borderRadius: 5,
    margin: 10,
  },
});
