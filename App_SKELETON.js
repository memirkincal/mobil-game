import React, { useState } from 'react';
import { Button, Text, View } from 'react-native';

function DigitalPet({ isim, tur }) {
  const [aclik, setAclik] = useState(40);
  const [mutluluk, setMutluluk] = useState(60);

  const besle = () => {
    setAclik((prev) => Math.max(0, prev - 15));
  };

  const oyna = () => {
    setMutluluk((prev) => Math.min(100, prev + 15));
    setAclik((prev) => Math.min(100, prev + 8));
  };

  return (
    <View>
      <Text>{isim}</Text>
      <Text>{tur}</Text>
      <Text>Aclik: {aclik}</Text>
      <Text>Mutluluk: {mutluluk}</Text>
      <Button title="Besle" onPress={besle} />
      <Button title="Oyna" onPress={oyna} />
    </View>
  );
}

export default function App() {
  return <DigitalPet isim="Pixel" tur="Kedi" />;
}
