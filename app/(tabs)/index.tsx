import { useState } from 'react';
import { Button, FlatList, Pressable, Text, TextInput, View } from 'react-native';

type Gorev = { id: string; baslik: string; bitti: boolean };

export default function Home() {
  const [metin, setMetin] = useState('');
  const [liste, setListe] = useState<Gorev[]>([]);

  const ekle = () => {
    const t = metin.trim();
    if (!t) return;
    setListe(L => [{ id: Date.now().toString(), baslik: t, bitti: false }, ...L]);
    setMetin('');
  };
  const toggle = (id: string) => setListe(L => L.map(g => g.id===id ? {...g,bitti:!g.bitti} : g));
  const sil = (id: string) => setListe(L => L.filter(g => g.id!==id));

  return (
    <View style={{ flex:1, padding:16, gap:12 }}>
      <Text style={{ fontSize:22, textAlign:'center' }}>To-Do</Text>

      <View style={{ flexDirection:'row', gap:8 }}>
        <TextInput
          value={metin}
          onChangeText={setMetin}
          placeholder="Görev yaz..."
          style={{ flex:1, borderWidth:1, borderColor:'#ccc', borderRadius:8, paddingHorizontal:12, height:44 }}
        />
        <Button title="Ekle" onPress={ekle} />
      </View>

      <FlatList
        data={liste}
        keyExtractor={x=>x.id}
        renderItem={({item}) => (
          <Pressable
            onPress={()=>toggle(item.id)}
            onLongPress={()=>sil(item.id)}
            style={{ backgroundColor:'#fff', padding:12, borderRadius:10, marginBottom:8 }}
          >
            <Text style={{ fontSize:16, textDecorationLine:item.bitti?'line-through':'none' }}>
              • {item.baslik}
            </Text>
            <Text style={{ color:'#888', marginTop:4 }}>
              {item.bitti ? '✓ Tamamlandı' : 'Devam ediyor'}
            </Text>
            <Text style={{ color:'#c00', fontSize:12, marginTop:4 }}>(Uzun bas → sil)</Text>
          </Pressable>
        )}
      />
    </View>
  );
}
