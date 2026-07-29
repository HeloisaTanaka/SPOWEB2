import React, { useState, useEffect } from 'react';
import {
StyleSheet,
Text,
View,
TextInput,
TouchableOpacity,
ScrollView,
SafeAreaView
} from 'react-native';
import * as Speech from 'expo-speech';

export default function App() {
// Confirmacao de execucao do motor Hermes no terminal
useEffect(() => {
const isHermes = () => !!global.HermesInternal;
console.log("[SISTEMA] O motor Hermes esta ativo?", isHermes());
}, []);

// Estados Nativos da Aplicacao
const [currentScreen, setCurrentScreen] = useState('login'); // login | register | focus | series | exercise
const [calmMode, setCalmMode] = useState(false);
const [selectedFocus, setSelectedFocus] = useState('🧬 Genetica');
// Dados do Usuario
const [user, setUser] = useState('');
const [password, setPassword] = useState('');

// Estado do Exercicio
const [feedback, setFeedback] = useState(null);

// Recurso de Acessibilidade: Leitor de Voz Protegido contra Excecoes
const speakText = (text) => {
try {
Speech.speak(text, { language: 'pt-BR' });
} catch (error) {
console.log("Erro no modulo de voz:", error);
}
};

// Cores Dinamicas (Modo Calmaria vs Padrao) - Tema Biologia
const theme = {
bg: calmMode ? '#F5EFE6' : '#F4FBF7',
cardBg: calmMode ? '#F0FDF4' : '#FFFFFF',
primaryBio: calmMode ? '#1A4D2E' : '#2D6A4F',
accentBio: calmMode ? '#4F6F52' : '#40916C',
textDark: '#1E2022',
textMuted: '#E86A33',
border: calmMode ? '#B7E4C7' : '#D8F3DC',
};

return (
<SafeAreaView style={[styles.container, { backgroundColor: theme.bg }]}>
{/* HEADER FIXO DE ACESSIBILIDADE */}
<View style={[styles.header, { backgroundColor: theme.cardBg, borderColor: theme.border }]}>
<TouchableOpacity
style={styles.headerBtn}
onPress={() => speakText("Modo de acessibilidade com leitura de voz ativado.")}
>
<Text style={styles.headerBtnText}>🔊 OUVIR</Text>
</TouchableOpacity>

<Text style={[styles.headerTitle, { color: theme.primaryBio }]}>Biologia SP</Text>

<TouchableOpacity
style={[styles.headerBtn, calmMode && { backgroundColor: '#B7E4C7' }]}
onPress={() => {
setCalmMode(!calmMode);
speakText(calmMode ? "Modo padrao ativado" : "Modo calmaria ativado");
}}
>
<Text style={styles.headerBtnText}>🧘 Calmaria</Text>
</TouchableOpacity>
</View>

<ScrollView contentContainerStyle={styles.scrollContent}>

{/* TELA 1: ACESSO SIMPLIFICADO */}
{currentScreen === 'login' && (
<View style={styles.screenBox}>
<Text style={[styles.title, { color: theme.primaryBio }]}>Acesso Simplificado</Text>
<Text style={styles.subtitle}>Digite seu nome e senha para comecar</Text>

<Text style={styles.label}>NOME OU APELIDO</Text>
<TextInput
style={[styles.input, { borderColor: theme.border, backgroundColor: theme.cardBg }]}
placeholder="Ex: AlunoBio"
value={user}
onChangeText={setUser}
/>

<Text style={styles.label}>SENHA</Text>
<TextInput
style={[styles.input, { borderColor: theme.border, backgroundColor: theme.cardBg }]}
placeholder="••••••••"
secureTextEntry
value={password}
onChangeText={setPassword}
/>

<TouchableOpacity
style={[styles.btnPrimary, { backgroundColor: theme.accentBio }]}
onPress={() => {
speakText("Bem-vindo! Escolha seu tema favorito.");
setCurrentScreen('focus');
}}
>
<Text style={styles.btnPrimaryText}>ENTRAR</Text>
</TouchableOpacity>

<TouchableOpacity style={styles.linkBtn}>
<Text style={{ color: theme.primaryBio, fontWeight: '500' }}>Esqueceu a senha?</Text>
</TouchableOpacity>

<TouchableOpacity
style={[styles.btnSecondary, { borderColor: theme.primaryBio }]}
onPress={() => setCurrentScreen('register')}
>
<Text style={[styles.btnSecondaryText, { color: theme.primaryBio }]}>Criar Nova Conta</Text>
</TouchableOpacity>
</View>
)}

{/* TELA 1.1: CADASTRO */}
{currentScreen === 'register' && (
<View style={styles.screenBox}>
<Text style={[styles.title, { color: theme.primaryBio }]}>Criar Nova Conta</Text>
<Text style={styles.subtitle}>Preencha os dados simples abaixo</Text>

<Text style={styles.label}>NOME OU APELIDO</Text>
<TextInput style={[styles.input, { borderColor: theme.border, backgroundColor: theme.cardBg }]} placeholder="Seu apelido" />

<Text style={styles.label}>CRIE UMA SENHA</Text>
<TextInput style={[styles.input, { borderColor: theme.border, backgroundColor: theme.cardBg }]} secureTextEntry placeholder="Sua senha" />

<TouchableOpacity
style={[styles.btnPrimary, { backgroundColor: theme.accentBio }]}
onPress={() => setCurrentScreen('focus')}
>
<Text style={styles.btnPrimaryText}>CADASTRAR E CONTINUAR</Text>
</TouchableOpacity>

<TouchableOpacity style={styles.linkBtn} onPress={() => setCurrentScreen('login')}>
<Text style={{ color: theme.primaryBio, fontWeight: '500' }}>Voltar para o Login</Text>
</TouchableOpacity>
</View>
)}

{/* TELA 2: MAPEAMENTO DE HIPERFOCO */}
{currentScreen === 'focus' && (
<View style={styles.screenBox}>
<Text style={[styles.title, { color: theme.primaryBio }]}>Qual e seu tema favorito?</Text>
<Text style={styles.subtitle}>Escolha um assunto para adaptar seus problemas:</Text>

<View style={styles.grid}>
{[
{ label: '​🫁​ Fisiologia', desc: 'Sistemas, órgãos e tecidos' },
{ label: '🌷​ Botânica', desc: 'Plantas, algas e fungos' },
{ label: '🦠 Citologia', desc: 'Células' },
{ label: '🤒 Patologia', desc: 'Causas e efeitos de doenças' }
].map((item) => (
<TouchableOpacity
key={item.label}
style={[
styles.focusCard,
{ backgroundColor: theme.cardBg, borderColor: theme.border },
selectedFocus === item.label && { borderColor: theme.accentBio, borderWidth: 3 }
]}
onPress={() => {
setSelectedFocus(item.label);
speakText("Tema selecionado: " + item.label);
}}
>
<Text style={styles.focusTitle}>{item.label}</Text>
<Text style={styles.focusDesc}>{item.desc}</Text>
</TouchableOpacity>
))}
</View>

<TouchableOpacity
style={[styles.btnPrimary, { backgroundColor: theme.accentBio, marginTop: 15 }]}
onPress={() => {
speakText("Tema confirmado. Escolha a serie do Ensino Medio.");
setCurrentScreen('series');
}}
>
<Text style={styles.btnPrimaryText}>CONFIRMAR TEMA</Text>
</TouchableOpacity>
</View>
)}

{/* TELA 3: SERIES MATRIZ SEDUC-SP */}
{currentScreen === 'series' && (
<View style={styles.screenBox}>
<View style={styles.bannerTema}>
<Text style={styles.bannerTemaText}>Tema Ativo: {selectedFocus}</Text>
</View>

<Text style={[styles.title, { color: theme.primaryBio, marginVertical: 10 }]}>Escolha a Serie</Text>

<TouchableOpacity
style={[styles.serieCard, { backgroundColor: theme.cardBg, borderColor: theme.border }]}
onPress={() => setCurrentScreen('exercise')}
>
<Text style={[styles.serieTitle, { color: theme.primaryBio }]}>1a Serie do Ensino Medio</Text>
<Text style={[styles.contextTag, { color: theme.accentBio }]}>Contexto: {selectedFocus}</Text>
<Text style={styles.bulletText}>• Bioquímica Celular</Text>
<Text style={styles.bulletText}>• Citologia</Text>
<Text style={styles.bulletText}>• Metabolismo</Text>
<Text style={styles.bulletText}>• Ecologia</Text>
</TouchableOpacity>

<TouchableOpacity style={[styles.serieCard, { backgroundColor: theme.cardBg, borderColor: theme.border }]}>
<Text style={[styles.serieTitle, { color: theme.primaryBio }]}>2a Serie do Ensino Medio</Text>
<Text style={[styles.contextTag, { color: theme.accentBio }]}>Contexto: {selectedFocus}</Text>
<Text style={styles.bulletText}>•Taxonomia e Sistemática</Text>
<Text style={styles.bulletText}>•Reinos dos Seres Vivos</Text>
<Text style={styles.bulletText}>•Anatomia e Fisiologia Humana</Text>
</TouchableOpacity>

<TouchableOpacity style={[styles.serieCard, { backgroundColor: theme.cardBg, borderColor: theme.border }]}>
<Text style={[styles.serieTitle, { color: theme.primaryBio }]}>3a Serie do Ensino Medio</Text>
<Text style={[styles.contextTag, { color: theme.accentBio }]}>Contexto: {selectedFocus}</Text>
<Text style={styles.bulletText}>• Genetica</Text>
<Text style={styles.bulletText}>• Evolucao e Selecao Natural</Text>
<Text style={styles.bulletText}>• Biotecnologia e Engenharia Genética</Text>
</TouchableOpacity>
</View>
)}

{/* TELA 4: EXERCICIO ADAPTADO */}
{currentScreen === 'exercise' && (
<View style={styles.screenBox}>
<View style={styles.bannerTema}>
<Text style={styles.bannerTemaText}>1a Serie • {selectedFocus}</Text>
</View>

<View style={[styles.exerciseBox, { backgroundColor: theme.cardBg, borderColor: theme.border }]}>
<Text style={styles.enunciado}>
  
{selectedFocus.includes('Citologia')
? 'Qual organela é responsável pela digestão celular?'
: 'Qual organela é responsável pela digestão celular?'}
</Text>

<TouchableOpacity
style={styles.optionBtn}
onPress={() => {
setFeedback('success');
speakText("Parabens! O lisossomo faz a digestão celular ao produzir suas enzimas digestivas.");
}}
>
<Text style={styles.optionBtnText}>( A ) Lisossomo </Text>
</TouchableOpacity>

<TouchableOpacity
style={styles.optionBtn}
onPress={() => {
setFeedback('hint');
speakText("Dica: Pense na organela responsavel pela produção de enzima.");
}}
>
<Text style={styles.optionBtnText}>( B ) Ribossomo</Text>
</TouchableOpacity>

{feedback === 'success' && (
<View style={[styles.feedbackBox, { backgroundColor: '#E8F5E9' }]}>
<Text style={{ color: '#1B4332', fontWeight: 'bold' }}>
🎉 Parabens! Voce acertou.  O lisossomo faz a digestão celular ao produzir suas enzimas digestivas.
</Text>
</View>
)}

{feedback === 'hint' && (
<View style={[styles.feedbackBox, { backgroundColor: '#FFFBEB' }]}>
<Text style={{ color: '#92400E', fontWeight: 'bold' }}>
💡 Dica: A organela desejada realiza a produção de enzima.
</Text>
</View>
)}
</View>

<TouchableOpacity
style={[styles.btnSecondary, { borderColor: theme.primaryBio, marginTop: 15 }]}
onPress={() => {
setFeedback(null);
setCurrentScreen('series');
}}
>
<Text style={[styles.btnSecondaryText, { color: theme.primaryBio }]}>← Voltar para as Series</Text>
</TouchableOpacity>
</View>
)}

</ScrollView>
</SafeAreaView>
);
}

const styles = StyleSheet.create({
container: { flex: 1 },
header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 16, paddingVertical: 12, borderBottomWidth: 1 },
headerTitle: { fontSize: 15, fontWeight: '700', letterSpacing: -0.3 },
headerBtn: { backgroundColor: '#E8F5E9', borderRadius: 20, paddingHorizontal: 12, paddingVertical: 6 },
headerBtnText: { fontSize: 13, fontWeight: '600' },
scrollContent: { padding: 20, alignItems: 'center' },
screenBox: { width: '100%', maxWidth: 410 },
title: { fontSize: 22, fontWeight: '700', textAlign: 'center', marginBottom: 4, letterSpacing: -0.5 },
subtitle: { fontSize: 14, color: '#52796F', textAlign: 'center', marginBottom: 16 },
label: { fontSize: 12, fontWeight: '600', color: '#52796F', marginTop: 10, marginBottom: 4, letterSpacing: 0.5 },
input: { width: '100%', height: 50, borderWidth: 1, borderRadius: 12, paddingHorizontal: 14, fontSize: 15 },
btnPrimary: { height: 52, borderRadius: 12, justifyContent: 'center', alignItems: 'center', marginTop: 16 },
btnPrimaryText: { color: '#FFFFFF', fontSize: 16, fontWeight: '600' },
btnSecondary: { height: 48, borderRadius: 12, borderWidth: 1, justifyContent: 'center', alignItems: 'center', marginTop: 10 },
btnSecondaryText: { fontSize: 15, fontWeight: '600' },
linkBtn: { alignItems: 'center', paddingVertical: 10 },
grid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', gap: 10 },
focusCard: { width: '48%', padding: 16, borderRadius: 18, borderWidth: 1, alignItems: 'center' },
focusTitle: { fontSize: 15, fontWeight: '600', marginBottom: 4 },
focusDesc: { fontSize: 12, color: '#52796F', textAlign: 'center' },
bannerTema: { backgroundColor: '#E8F5E9', borderRadius: 12, padding: 10, alignItems: 'center' },
bannerTemaText: { color: '#2D6A4F', fontWeight: '600', fontSize: 13 },
serieCard: { borderWidth: 1, borderRadius: 18, padding: 16, marginBottom: 12 },
serieTitle: { fontSize: 16, fontWeight: '700' },
contextTag: { fontSize: 12, fontWeight: '600', marginVertical: 4 },
bulletText: { fontSize: 13, color: '#52796F', lineHeight: 20 },
exerciseBox: { borderWidth: 1, borderRadius: 18, padding: 18, marginTop: 10 },
enunciado: { fontSize: 15, fontWeight: '600', lineHeight: 22, marginBottom: 16 },
optionBtn: { minHeight: 48, backgroundColor: '#F4FBF7', borderWidth: 1, borderColor: '#D8F3DC', borderRadius: 12, padding: 14, justifyContent: 'center', marginBottom: 10 },
optionBtnText: { fontSize: 15, fontWeight: '500', color: '#1C311C' },
feedbackBox: { padding: 14, borderRadius: 12, marginTop: 10 },
});