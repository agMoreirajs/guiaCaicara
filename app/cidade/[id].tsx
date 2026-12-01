import { FlatList, ImageBackground, StyleSheet, Text, View } from 'react-native';
import { router, Stack, useLocalSearchParams } from 'expo-router';
import AttractionCard from '@/src/components/AttractionCard';
import { getCidadeById } from '@/src/database/database';
import { COLORS } from '@/src/theme/colors';
import { useLanguage } from '@/src/context/LanguageContext';

const SLOGANS_CIDADES: Record<string, { pt: string; en: string; es: string }> = {
  santos: {
    pt: 'Porto, orla e história',
    en: 'Port, waterfront and history',
    es: 'Puerto, costa e historia',
  },
  'sao-vicente': {
    pt: 'Primeira vila do Brasil',
    en: 'First village of Brazil',
    es: 'Primera villa de Brasil',
  },
  peruibe: {
    pt: 'Natureza e tranquilidade',
    en: 'Nature and tranquility',
    es: 'Naturaleza y tranquilidad',
  },
  'praia-grande': {
    pt: 'Praias largas e lazer',
    en: 'Wide beaches and leisure',
    es: 'Playas amplias y ocio',
  },
  mongagua: {
    pt: 'Cachoeiras, serra e mar',
    en: 'Waterfalls, hills and sea',
    es: 'Cascadas, sierra y mar',
  },
  itanhaem: {
    pt: 'História, rios e praias',
    en: 'History, rivers and beaches',
    es: 'Historia, ríos y playas',
  },
  guaruja: {
    pt: 'Mirantes, enseadas e praias',
    en: 'Viewpoints, coves and beaches',
    es: 'Miradores, calas y playas',
  },
  cubatao: {
    pt: 'Serra do Mar e história',
    en: 'Serra do Mar and history',
    es: 'Serra do Mar e historia',
  },
  bertioga: {
    pt: 'Mata Atlântica e litoral',
    en: 'Atlantic Forest and coast',
    es: 'Bosque Atlántico y costa',
  },
};

const TEXTOS_CIDADE = {
  pt: {
    naoEncontrada: 'Cidade não encontrada.',
    rodape: 'Principais pontos turísticos',
  },
  en: {
    naoEncontrada: 'City not found.',
    rodape: 'Main tourist attractions',
  },
  es: {
    naoEncontrada: 'Ciudad no encontrada.',
    rodape: 'Principales puntos turísticos',
  },
} as const;

export default function CidadeDetalheScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { idioma } = useLanguage();
  const cidade = getCidadeById(id);

  const idiomaAtivo: 'pt' | 'en' | 'es' =
    idioma === 'en' || idioma === 'es' ? idioma : 'pt';
  const textos = TEXTOS_CIDADE[idiomaAtivo];

  if (!cidade) {
    return (
      <View style={styles.vazio}>
        <Text style={styles.textoVazio}>{textos.naoEncontrada}</Text>
      </View>
    );
  }

  const cidadeDados = cidade as Record<string, any>;
  const chaveCidade = String(cidade.id ?? cidade.nome ?? id ?? '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/\s+/g, '-');

  const sloganPadrao = SLOGANS_CIDADES[chaveCidade];
  const sloganOriginal = cidadeDados.slogan ?? cidadeDados.subtitulo ?? sloganPadrao?.pt ?? '';

  const sloganExibido =
    idiomaAtivo === 'en'
      ? cidadeDados.slogan_en ?? cidadeDados.subtitulo_en ?? sloganPadrao?.en ?? sloganOriginal
      : idiomaAtivo === 'es'
        ? cidadeDados.slogan_es ?? cidadeDados.subtitulo_es ?? sloganPadrao?.es ?? sloganOriginal
        : sloganOriginal;

  return (
    <>
      <Stack.Screen options={{ title: cidade.nome }} />
      <FlatList
        style={styles.container}
        data={cidade.atracoes}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.conteudo}
        ListHeaderComponent={
          <ImageBackground source={cidade.imagem} style={styles.hero}>
            <View style={styles.heroOverlay}>
              <Text style={styles.heroTitulo}>{cidade.nome}</Text>
              {!!sloganExibido && <Text style={styles.heroSlogan}>{sloganExibido}</Text>}
            </View>
          </ImageBackground>
        }
        renderItem={({ item }) => (
          <AttractionCard
            attraction={{ ...item, cidadeId: cidade.id, cidadeNome: cidade.nome }}
            onPress={() => router.push(`/atracao/${item.id}`)}
          />
        )}
        ListFooterComponent={<Text style={styles.rodape}>{textos.rodape}</Text>}
      />
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.areia,
  },
  conteudo: {
    paddingBottom: 30,
  },
  vazio: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.areia,
    padding: 20,
  },
  textoVazio: {
    fontSize: 15,
    fontWeight: '600',
    color: COLORS.texto,
    textAlign: 'center',
  },
  hero: {
    height: 220,
    justifyContent: 'flex-end',
    marginBottom: 16,
  },
  heroOverlay: {
    backgroundColor: 'rgba(11, 79, 124, 0.5)',
    paddingHorizontal: 20,
    paddingVertical: 18,
  },
  heroTitulo: {
    fontSize: 30,
    fontWeight: '800',
    color: COLORS.branco,
  },
  heroSlogan: {
    fontSize: 15,
    color: '#EAF6FF',
    marginTop: 4,
  },
  rodape: {
    textAlign: 'center',
    color: COLORS.textoSuave,
    fontSize: 12,
    marginTop: 8,
    marginBottom: 12,
  },
});