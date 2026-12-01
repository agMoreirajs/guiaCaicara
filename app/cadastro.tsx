import { useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { Stack, useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { cadastrarUsuario } from '@/src/services/api';
import { COLORS } from '@/src/theme/colors';
import { useLanguage } from '@/src/context/LanguageContext';

const TEXTOS_CADASTRO = {
  pt: {
    tituloHeader: 'Criar conta',
    titulo: 'Criar sua conta',
    subtitulo: 'Cadastre-se para salvar suas atrações favoritas na Baixada Santista.',
    nomeCompleto: 'Nome completo',
    usuario: 'Nome de usuário',
    email: 'E-mail',
    senha: 'Senha',
    confirmarSenha: 'Confirmar senha',
    botaoSalvar: 'Finalizar cadastro',
    voltarLogin: 'Já tenho conta — Voltar para o login',
    atencao: 'Atenção',
    preenchaCampos: 'Preencha todos os campos.',
    senhasDiferentes: 'As senhas não coincidem.',
    contaCriadaTitulo: 'Conta criada!',
    contaCriadaMensagem: 'Agora faça login com seu usuário e senha.',
    irParaLogin: 'Ir para o login',
    erroCadastroTitulo: 'Erro no cadastro',
  },
  en: {
    tituloHeader: 'Create account',
    titulo: 'Create your account',
    subtitulo: 'Sign up to save your favorite attractions in Baixada Santista.',
    nomeCompleto: 'Full name',
    usuario: 'Username',
    email: 'Email',
    senha: 'Password',
    confirmarSenha: 'Confirm password',
    botaoSalvar: 'Complete sign up',
    voltarLogin: 'Already have an account — Back to login',
    atencao: 'Warning',
    preenchaCampos: 'Please fill in all fields.',
    senhasDiferentes: 'Passwords do not match.',
    contaCriadaTitulo: 'Account created!',
    contaCriadaMensagem: 'Now sign in with your username and password.',
    irParaLogin: 'Go to login',
    erroCadastroTitulo: 'Sign up error',
  },
  es: {
    tituloHeader: 'Crear cuenta',
    titulo: 'Crear tu cuenta',
    subtitulo: 'Regístrate para guardar tus atracciones favoritas en la Baixada Santista.',
    nomeCompleto: 'Nombre completo',
    usuario: 'Nombre de usuario',
    email: 'Correo electrónico',
    senha: 'Contraseña',
    confirmarSenha: 'Confirmar contraseña',
    botaoSalvar: 'Finalizar registro',
    voltarLogin: 'Ya tengo cuenta — Volver al inicio de sesión',
    atencao: 'Atención',
    preenchaCampos: 'Completa todos los campos.',
    senhasDiferentes: 'Las contraseñas no coinciden.',
    contaCriadaTitulo: '¡Cuenta creada!',
    contaCriadaMensagem: 'Ahora inicia sesión con tu usuario y contraseña.',
    irParaLogin: 'Ir al inicio de sesión',
    erroCadastroTitulo: 'Error en el registro',
  },
} as const;

export default function CadastroScreen() {
  const router = useRouter();
  const { idioma } = useLanguage();
  const idiomaAtivo: 'pt' | 'en' | 'es' =
    idioma === 'en' || idioma === 'es' ? idioma : 'pt';
  const textos = TEXTOS_CADASTRO[idiomaAtivo];

  const [nome, setNome] = useState('');
  const [usuario, setUsuario] = useState('');
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [confirmarSenha, setConfirmarSenha] = useState('');
  const [carregando, setCarregando] = useState(false);

  const handleCadastro = async () => {
    if (!nome.trim() || !usuario.trim() || !email.trim() || !senha.trim()) {
      Alert.alert(textos.atencao, textos.preenchaCampos);
      return;
    }

    if (senha !== confirmarSenha) {
      Alert.alert(textos.atencao, textos.senhasDiferentes);
      return;
    }

    try {
      setCarregando(true);
      await cadastrarUsuario(nome.trim(), usuario.trim(), email.trim(), senha);
      Alert.alert(textos.contaCriadaTitulo, textos.contaCriadaMensagem, [
        { text: textos.irParaLogin, onPress: () => router.back() },
      ]);
    } catch (erro: any) {
      Alert.alert(textos.erroCadastroTitulo, erro.message);
    } finally {
      setCarregando(false);
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.flex}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <Stack.Screen options={{ title: textos.tituloHeader, headerShadowVisible: false }} />
      <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
        <Text style={styles.titulo}>{textos.titulo}</Text>
        <Text style={styles.subtitulo}>{textos.subtitulo}</Text>

        <View style={styles.formulario}>
          <View style={styles.inputBox}>
            <Ionicons name="id-card-outline" size={20} color={COLORS.azulMarinho} />
            <TextInput
              style={styles.input}
              placeholder={textos.nomeCompleto}
              placeholderTextColor="#8A94A6"
              value={nome}
              onChangeText={setNome}
            />
          </View>

          <View style={styles.inputBox}>
            <Ionicons name="person-outline" size={20} color={COLORS.azulMarinho} />
            <TextInput
              style={styles.input}
              placeholder={textos.usuario}
              placeholderTextColor="#8A94A6"
              autoCapitalize="none"
              value={usuario}
              onChangeText={setUsuario}
            />
          </View>

          <View style={styles.inputBox}>
            <Ionicons name="mail-outline" size={20} color={COLORS.azulMarinho} />
            <TextInput
              style={styles.input}
              placeholder={textos.email}
              placeholderTextColor="#8A94A6"
              keyboardType="email-address"
              autoCapitalize="none"
              value={email}
              onChangeText={setEmail}
            />
          </View>

          <View style={styles.inputBox}>
            <Ionicons name="lock-closed-outline" size={20} color={COLORS.azulMarinho} />
            <TextInput
              style={styles.input}
              placeholder={textos.senha}
              placeholderTextColor="#8A94A6"
              secureTextEntry
              value={senha}
              onChangeText={setSenha}
            />
          </View>

          <View style={styles.inputBox}>
            <Ionicons name="shield-checkmark-outline" size={20} color={COLORS.azulMarinho} />
            <TextInput
              style={styles.input}
              placeholder={textos.confirmarSenha}
              placeholderTextColor="#8A94A6"
              secureTextEntry
              value={confirmarSenha}
              onChangeText={setConfirmarSenha}
            />
          </View>

          <TouchableOpacity
            style={styles.botaoSalvar}
            onPress={handleCadastro}
            disabled={carregando}
          >
            {carregando ? (
              <ActivityIndicator color="#FFF" />
            ) : (
              <Text style={styles.textoBotao}>{textos.botaoSalvar}</Text>
            )}
          </TouchableOpacity>

          <TouchableOpacity style={styles.botaoVoltar} onPress={() => router.back()}>
            <Text style={styles.textoVoltar}>{textos.voltarLogin}</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1, backgroundColor: COLORS.areia },
  container: { flexGrow: 1, justifyContent: 'center', padding: 24 },
  titulo: { fontSize: 26, fontWeight: '800', color: '#14213D' },
  subtitulo: { fontSize: 14, color: '#6C757D', marginTop: 6, marginBottom: 24 },
  formulario: { gap: 12 },
  inputBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    paddingHorizontal: 14,
    height: 52,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    gap: 10,
  },
  input: { flex: 1, fontSize: 15, color: COLORS.texto },
  botaoSalvar: {
    backgroundColor: COLORS.azulMarinho,
    height: 54,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 8,
  },
  textoBotao: { color: '#FFFFFF', fontSize: 16, fontWeight: '700' },
  botaoVoltar: { marginTop: 12, alignItems: 'center', paddingVertical: 8 },
  textoVoltar: { color: COLORS.azulMarinho, fontWeight: '600', fontSize: 14 },
});