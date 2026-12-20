import * as Device from 'expo-device';
import { Button, Platform, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { AnimatedIcon } from '@/components/animated-icon';
import { HintRow } from '@/components/hint-row';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { WebBadge } from '@/components/web-badge';
import { BottomTabInset, MaxContentWidth, Spacing } from '@/constants/theme';
import Adicionarcarrinho from './logica';
import { useState } from 'react';

export const carrinho = []; // Array para armazenar os produtos no carrinho
export const produtos = [{ id: 1, nome: 'Produto 1', categoria: 'Categoria 1', preco: 10 },
  { id: 2, nome: 'Produto 2', categoria: 'Categoria 2', preco: 20 },
  { id: 3, nome: 'Produto 3', categoria: 'Categoria 3', preco: 30 },];

export default function HomeScreen() {
   function Adicionarcarrinho(id: number) {
  setCarrinho(atual => ({ ...atual, [id]: (atual[id] ?? 0) + 1 })); 
}

  const [carrinho, setCarrinho] = useState<Carrinho>({});
       return (
    <SafeAreaView style={styles.heroSection}>
      <View>
        {produtos.map(p => (
          <Button
            key={p.id}
            title={p.nome}
            onPress={() => Adicionarcarrinho(p.id)}
          />
        ))}
      </View>
    </SafeAreaView>
  );
}


const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    flexDirection: 'row',
  },
  safeArea: {
    flex: 1,
    paddingHorizontal: Spacing.four,
    alignItems: 'center',
    gap: Spacing.three,
    paddingBottom: BottomTabInset + Spacing.three,
    maxWidth: MaxContentWidth,
  },
  heroSection: {
    alignItems: 'center',
    justifyContent: 'center',
    flex: 1,
    paddingHorizontal: Spacing.four,
    gap: Spacing.four,
  },
  title: {
    textAlign: 'center',
  },
  code: {
    textTransform: 'uppercase',
  },
  stepContainer: {
    gap: Spacing.three,
    alignSelf: 'stretch',
    paddingHorizontal: Spacing.three,
    paddingVertical: Spacing.four,
    borderRadius: Spacing.four,
  },
});
