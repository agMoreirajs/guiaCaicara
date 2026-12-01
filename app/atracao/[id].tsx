import { Image, Linking, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Stack, useLocalSearchParams } from 'expo-router';
import FavoriteButton from '@/src/components/FavoriteButton';
import InfoBlock from '@/src/components/InfoBlock';
import { getAtracaoById } from '@/src/database/database';
import {
  obterIdiomaAtivo,
  traduzirCampoAtracao,
  traduzirCategoriaAtracao,
} from '@/src/database/traducoesAtracoes';
import { COLORS } from '@/src/theme/colors';
import { useLanguage } from '@/src/context/LanguageContext';

const ROTULOS_TELA = {
  pt: {
    tituloTela: 'Atração',
    naoEncontrada: 'Atração não encontrada.',
    endereco: 'Endereço',
    horarios: 'Horário de funcionamento',
    historia: 'História e importância',
  },
  en: {
    tituloTela: 'Attraction',
    naoEncontrada: 'Attraction not found.',
    endereco: 'Address',
    horarios: 'Opening hours',
    historia: 'History and significance',
  },
  es: {
    tituloTela: 'Atracción',
    naoEncontrada: 'Atracción no encontrada.',
    endereco: 'Dirección',
    horarios: 'Horario de atención',
    historia: 'Historia e importancia',
  },
} as const;

export default function AtracaoDetalheScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { idioma } = useLanguage();
  const atracao = getAtracaoById(id);

  const idiomaAtivo = obterIdiomaAtivo(idioma);
  const rotulos = ROTULOS_TELA[idiomaAtivo];

  if (!atracao) {
    return (
      <View style={styles.vazio}>
        <Text style={styles.textoVazio}>{rotulos.naoEncontrada}</Text>
      </View>
    );
  }

  const atracaoDados = atracao as Record<string, any>;
  const atracaoId = String(atracao.id ?? id ?? '');

  const categoriaExibida = traduzirCategoriaAtracao(
    atracao.categoria,
    idiomaAtivo,
    atracaoDados
  );

  const nomeExibido = traduzirCampoAtracao(
    atracaoId,
    'nome',
    atracao.nome,
    idiomaAtivo,
    atracaoDados
  );

  const horariosExibidos = traduzirCampoAtracao(
    atracaoId,
    'horarios',
    atracao.horarios,
    idiomaAtivo,
    atracaoDados
  );

  const historiaExibida = traduzirCampoAtracao(
    atracaoId,
    'historia',
    atracao.historia,
    idiomaAtivo,
    atracaoDados
  );

  const { endereco } = atracao;

  const enderecoCompleto =
    `${endereco.rua}, ${endereco.numero}\n` +
    `${endereco.bairro}\n` +
    `${endereco.cidade} – ${endereco.estado}`;

  const abrirNoMapa = () => {
    const { coordenadas } = atracao;
    const query = coordenadas
      ? `${coordenadas.latitude},${coordenadas.longitude}`
      : encodeURIComponent(
          `${atracao.nome}, ${endereco.cidade}, ${endereco.estado}, Brasil`
        );

    Linking.openURL(`https://www.google.com/maps/search/?api=1&query=${query}`);
  };

  return (
    <>
      <Stack.Screen options={{ title: rotulos.tituloTela }} />
      <ScrollView style={styles.container} contentContainerStyle={styles.conteudo}>
        <Image source={atracao.imagem} style={styles.imagem} />

        <View style={styles.corpo}>
          <View style={styles.linhaTopo}>
            <View style={styles.badge}>
              <Text style={styles.badgeTexto}>{categoriaExibida}</Text>
            </View>
            <FavoriteButton atracaoId={atracao.id} size={28} />
          </View>

          <Text style={styles.nome}>{nomeExibido}</Text>

          <InfoBlock
            icon="location-outline"
            titulo={rotulos.endereco}
            texto={enderecoCompleto}
            onPress={abrirNoMapa}
          />
          <InfoBlock
            icon="time-outline"
            titulo={rotulos.horarios}
            texto={horariosExibidos}
          />
          <InfoBlock
            icon="book-outline"
            titulo={rotulos.historia}
            texto={historiaExibida}
          />
        </View>
      </ScrollView>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.areia,
  },
  conteudo: {
    paddingBottom: 40,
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
  },
  imagem: {
    width: '100%',
    height: 240,
  },
  corpo: {
    padding: 20,
  },
  linhaTopo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  badge: {
    backgroundColor: '#E8F4FB',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
  },
  badgeTexto: {
    color: COLORS.azulMarinho,
    fontWeight: '700',
    fontSize: 12,
  },
  nome: {
    fontSize: 24,
    fontWeight: '800',
    color: COLORS.texto,
    marginVertical: 12,
  },
});