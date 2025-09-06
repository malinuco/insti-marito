import React, { useMemo, useState } from 'react';
import {
  SafeAreaView,
  View,
  Text,
  StyleSheet,
  ScrollView,
  TextInput,
  Pressable,
  StatusBar,
  Platform,
  Linking,
  Image
} from 'react-native';
import Formulario from './src/Formulario.js';

/* ---------- Tema ---------- */
const C = {
  bg: '#1a1333',          // fondo principal
  card: '#24124d',        // tarjetas
  soft: '#2a1a5a',        // tarjetas secundarias
  text: '#ffffff',        // texto sobre oscuro
  textMut: '#cfc8ff',     // texto tenue
  accent: '#f7e017',      // amarillo
  primary: '#6d28d9',     // morado principal (botones)
  stroke: 'rgba(247,224,23,0.25)',
  inputBg: '#ffffff',
  inputText: '#1a1333',
  inputBorder: '#f7e017',
};

/* ---------- App ---------- */
export default function App() {
  const [tab, setTab] = useState('inicio');
  const [modalVisible, setModalVisible] = useState(false);

  // Simulación de envío real (puedes conectar a tu API/Sheets/Zapier aquí)
  async function onSubmit(payload) {
    await new Promise(r => setTimeout(r, 1000));
    // Ejemplo real:
    // await fetch('https://TU-ENDPOINT.com/inscripciones', { method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify(payload) })
  }

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle={Platform.OS === 'ios' ? 'light-content' : 'light-content'} />
      <Header onApply={() => setModalVisible(true)} />

      {/* Body por tabs */}
      <View style={{ flex: 1 }}>
        {tab === 'inicio' && <Inicio onApply={() => setModalVisible(true)} />}
        {tab === 'contacto' && <Contacto onSend={() => setModalVisible(true)} />}
        {tab === 'carreras' && <Carreras onApply={() => setModalVisible(true)} />}
        {tab === 'admision' && <Admisiones onApply={() => setModalVisible(true)} />}
      </View>

      {/* Bottom Nav */}
      <BottomBar tab={tab} setTab={setTab} />

      {/* Formulario modal */}
      <Formulario
        modalVisible={modalVisible}
        setModalVisible={setModalVisible}
        onSubmit={onSubmit}
      />
    </SafeAreaView>
  );
}

/* ---------- Header ---------- */
function Header({ onApply }) {
  return (
    <View style={styles.header}>
      <View style={styles.logoBox}>
        <Text style={styles.logoEmoji}>日</Text>
      </View>
      <View style={{ flex: 1 }}>
        <Text style={styles.title}>Instituto Superior Tecnológico Japón</Text>
        <Text style={styles.subtitle}>Excelencia • Innovación • Tecnología</Text>
      </View>
      <Pressable style={styles.headerBtn} onPress={onApply}>
        <Text style={styles.headerBtnText}>Aplicar</Text>
      </Pressable>
    </View>
  );
}

/* ---------- Pantalla: Inicio ---------- */
function Inicio({ onApply }) {
  const destacados = [
    { titulo: 'Programas de Educación Continua', desc: 'Cursos y diplomados para profesionales.' },
    { titulo: 'Convenios Internacionales', desc: 'Oportunidades de intercambio y doble titulación.' },
    { titulo: 'Infraestructura de Vanguardia', desc: 'Laboratorios equipados con tecnología de punta.' },
  ];

  return (
    <ScrollView contentContainerStyle={{ padding: 16, paddingBottom: 110 }}>
      <Text style={styles.h1}>Bienvenido al ITS Japón</Text>
      <Text style={styles.p}>
        Formamos profesionales técnicos y tecnológicos con excelencia académica, 
        valores éticos y responsabilidad social, aptos para contribuir al desarrollo 
        sostenible del país.
      </Text>

      <Text style={[styles.h2, { marginTop: 18 }]}>Destacados</Text>
      <View style={{ gap: 10 }}>
        {destacados.map((d, i) => (
          <View key={i} style={styles.listItem}>
            <View style={styles.listIcon}><Text style={styles.listIconText}>★</Text></View>
            <View style={{ flex: 1 }}>
              <Text style={styles.itemTitle}>{d.titulo}</Text>
              <Text style={styles.itemDesc}>{d.desc}</Text>
            </View>
          </View>
        ))}
      </View>

      <Pressable style={[styles.primaryBtn, { alignSelf: 'center', marginTop: 16 }]} onPress={onApply}>
        <Text style={styles.primaryBtnText}>Postular Ahora</Text>
      </Pressable>
    </ScrollView>
  );
}

/* ---------- Pantalla: Contacto ---------- */
function Contacto({ onSend }) {
  const [nombre, setNombre] = useState('');
  const [correo, setCorreo] = useState('');
  const [mensaje, setMensaje] = useState('');

  return (
    <ScrollView contentContainerStyle={{ padding: 16, paddingBottom: 110 }}>
      <Text style={styles.h1}>Contacto</Text>

      <Text style={styles.h2}>Información de contacto</Text>
      <View style={{ gap: 10 }}>
        <InfoRow icon="📍" title="Dirección" desc="Av. Mariana de Jesús E7-48 y Occidental" onPress={() => Linking.openURL('https://maps.google.com/?q=Av.+Mariana+de+Jesús+E7-48+y+Occidental,+Quito')} />
        <InfoRow icon="📞" title="Teléfono" desc="(02) 382-7090" onPress={() => Linking.openURL('tel:+59323827090')} />
        <InfoRow icon="✉️" title="Correo electrónico" desc="info@itsjapon.edu.ec" onPress={() => Linking.openURL('mailto:info@itsjapon.edu.ec')} />
        <InfoRow icon="🌐" title="Sitio web" desc="itsjapon.edu.ec" onPress={() => Linking.openURL('https://itsjapon.edu.ec')} />
      </View>

      <Text style={[styles.h2, { marginTop: 16 }]}>Formulario de contacto</Text>
      <View style={styles.card}>
        <Text style={styles.label}>Nombre</Text>
        <TextInput
          value={nombre}
          onChangeText={setNombre}
          placeholder="Tu nombre"
          placeholderTextColor="#a3a3a3"
          style={styles.input}
        />
        <Text style={styles.label}>Correo electrónico</Text>
        <TextInput
          value={correo}
          onChangeText={setCorreo}
          placeholder="Tu correo electrónico"
          placeholderTextColor="#a3a3a3"
          keyboardType="email-address"
          autoCapitalize="none"
          style={styles.input}
        />
        <Text style={styles.label}>Mensaje</Text>
        <TextInput
          value={mensaje}
          onChangeText={setMensaje}
          placeholder="Tu mensaje"
          placeholderTextColor="#a3a3a3"
          multiline
          style={[styles.input, { height: 120, textAlignVertical: 'top' }]}
        />

        <Pressable style={[styles.primaryBtn, { alignSelf: 'flex-end' }]} onPress={onSend}>
          <Text style={styles.primaryBtnText}>Enviar</Text>
        </Pressable>
      </View>
    </ScrollView>
  );
}

function InfoRow({ icon, title, desc, onPress }) {
  return (
    <Pressable style={styles.infoRow} onPress={onPress}>
      <View style={styles.infoIcon}><Text style={styles.infoIconTxt}>{icon}</Text></View>
      <View style={{ flex: 1 }}>
        <Text style={styles.itemTitle}>{title}</Text>
        <Text style={styles.itemDesc}>{desc}</Text>
      </View>
    </Pressable>
  );
}

/* ---------- Pantalla: Carreras ---------- */
function Carreras({ onApply }) {
  const [q, setQ] = useState('');
  const data = useMemo(() => ([
    { icon: '🔧', nombre: 'Mecánica Automotriz', desc: 'Tecnología en mantenimiento de vehículos.' },
    { icon: '💻', nombre: 'Desarrollo de Software', desc: 'Diseño y desarrollo de aplicaciones.' },
    { icon: '🏗️', nombre: 'Construcción', desc: 'Tecnología en obras civiles y edificaciones.' },
    { icon: '📊', nombre: 'Contabilidad', desc: 'Gestión contable y financiera empresarial.' },
    { icon: '👔', nombre: 'Administración', desc: 'Gestión empresarial y administración de recursos.' },
    { icon: '🌐', nombre: 'Turismo', desc: 'Gestión y desarrollo de servicios turísticos.' },
  ]), []);

  const filtered = useMemo(() => {
    if (!q.trim()) return data;
    const s = q.toLowerCase();
    return data.filter(i => i.nombre.toLowerCase().includes(s) || i.desc.toLowerCase().includes(s));
  }, [q, data]);

  return (
    <ScrollView contentContainerStyle={{ padding: 16, paddingBottom: 110 }}>
      <Text style={styles.h1}>Carreras Tecnológicas</Text>
      <Text style={styles.p}>
        Ofrecemos carreras tecnológicas de tercer nivel con una duración de 5 semestres académicos.
      </Text>

      <View style={styles.searchBox}>
        <Text style={styles.searchIcon}>🔎</Text>
        <TextInput
          value={q}
          onChangeText={setQ}
          placeholder="Buscar carreras"
          placeholderTextColor="#a3a3a3"
          style={styles.searchInput}
        />
      </View>

      <View style={{ gap: 10, marginTop: 8 }}>
        {filtered.map((c, i) => (
          <View key={i} style={styles.carreraRow}>
            <View style={styles.carreraIcon}><Text style={styles.carreraIconTxt}>{c.icon}</Text></View>
            <View style={{ flex: 1 }}>
              <Text style={styles.itemTitle}>{c.nombre}</Text>
              <Text style={styles.itemDesc}>{c.desc}</Text>
            </View>
            <Pressable style={styles.outlineBtn} onPress={onApply}>
              <Text style={styles.outlineBtnText}>Postular</Text>
            </Pressable>
          </View>
        ))}
      </View>
    </ScrollView>
  );
}

/* ---------- Pantalla: Admisiones ---------- */
function Admisiones({ onApply }) {
  const steps = [
    { title: 'Solicitud en línea', desc: 'Completa el formulario de admisión.' },
    { title: 'Documentación', desc: 'Entrega de documentos requeridos.' },
    { title: 'Entrevista', desc: 'Proceso de entrevista con el departamento académico.' },
    { title: 'Matrícula', desc: 'Formalización de la matrícula y pago.' },
  ];

  const [docs, setDocs] = useState({
    cedula: false,
    titulo: false,
    foto: false,
    formulario: false,
  });

  function toggle(key) {
    setDocs(d => ({ ...d, [key]: !d[key] }));
  }

  return (
    <ScrollView contentContainerStyle={{ padding: 16, paddingBottom: 130 }}>
      <Text style={styles.h1}>Admisiones</Text>

      {/* Proceso de Admisión */}
      <Text style={styles.h2}>Proceso de Admisión</Text>
      <Text style={styles.p}>Sigue estos pasos para aplicar al Instituto Superior Tecnológico Japón:</Text>

      <View style={styles.card}>
        {steps.map((s, i) => (
          <View key={i} style={styles.stepRow}>
            <View style={styles.stepBullet}><Text style={styles.stepBulletTxt}>{i + 1}</Text></View>
            <View style={{ flex: 1 }}>
              <Text style={styles.itemTitle}>{s.title}</Text>
              <Text style={styles.itemDesc}>{s.desc}</Text>
            </View>
          </View>
        ))}
      </View>

      {/* Documentos Requeridos */}
      <Text style={[styles.h2, { marginTop: 16 }]}>Documentos Requeridos</Text>
      <Text style={styles.p}>Asegúrate de tener los siguientes documentos listos para la aplicación:</Text>

      <View style={styles.card}>
        <CheckRow label="Copia de cédula de identidad" value={docs.cedula} onToggle={() => toggle('cedula')} />
        <CheckRow label="Copia del título de bachiller" value={docs.titulo} onToggle={() => toggle('titulo')} />
        <CheckRow label="2 fotografías tamaño carnet" value={docs.foto} onToggle={() => toggle('foto')} />
        <CheckRow label="Formulario de inscripción completo" value={docs.formulario} onToggle={() => toggle('formulario')} />
      </View>

      {/* Fechas Importantes */}
      <Text style={[styles.h2, { marginTop: 16 }]}>Fechas Importantes</Text>
      <View style={styles.card}>
        <KeyDate label="Inscripciones" value="Todo el año" />
        <KeyDate label="Inicio de clases" value="Abril y Octubre" last />
      </View>

      <Pressable style={[styles.primaryBtn, { marginTop: 16 }]} onPress={onApply}>
        <Text style={styles.primaryBtnText}>Postular Ahora</Text>
      </Pressable>
    </ScrollView>
  );
}

function CheckRow({ label, value, onToggle }) {
  return (
    <Pressable style={styles.checkRow} onPress={onToggle}>
      <View style={[styles.checkbox, value && styles.checkboxOn]}>
        {value ? <Text style={styles.checkboxTick}>✓</Text> : null}
      </View>
      <Text style={styles.checkLabel}>{label}</Text>
    </Pressable>
  );
}

function KeyDate({ label, value, last }) {
  return (
    <View style={[styles.keyDate, !last && styles.keyDateLine]}>
      <Text style={styles.itemTitle}>{label}</Text>
      <Text style={styles.itemDesc}>{value}</Text>
    </View>
  );
}

/* ---------- BottomBar ---------- */
function BottomBar({ tab, setTab }) {
  const items = [
    { key: 'inicio', label: 'Inicio', icon: '🏠' },
    { key: 'contacto', label: 'Contacto', icon: '📞' },
    { key: 'carreras', label: 'Carreras', icon: '🎓' },
    { key: 'admision', label: 'Admisiones', icon: '📝' },
  ];
  return (
    <View style={styles.nav}>
      {items.map(it => {
        const active = tab === it.key;
        return (
          <Pressable key={it.key} style={styles.navItem} onPress={() => setTab(it.key)}>
            <Text style={[styles.navIcon, active && styles.navActive]}>{it.icon}</Text>
            <Text style={[styles.navLabel, active && styles.navActive]}>{it.label}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}

/* ---------- Styles ---------- */
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: C.bg },
  header: {
    flexDirection: 'row', alignItems: 'center',
    paddingHorizontal: 16, paddingVertical: 14,
    borderBottomWidth: 1, borderBottomColor: C.stroke, backgroundColor: C.bg,
  },
  logoBox: { height: 42, width: 42, borderRadius: 12, backgroundColor: C.accent, alignItems: 'center', justifyContent: 'center', marginRight: 12 },
  logoEmoji: { fontSize: 20, fontWeight: '900', color: C.bg },
  title: { color: C.text, fontSize: 16, fontWeight: '900' },
  subtitle: { color: C.textMut, fontSize: 12, marginTop: 2 },
  headerBtn: { paddingHorizontal: 12, paddingVertical: 8, borderRadius: 20, backgroundColor: C.primary, borderWidth: 1.5, borderColor: C.accent },
  headerBtnText: { color: C.text, fontWeight: '800', fontSize: 12 },

  h1: { color: C.text, fontSize: 20, fontWeight: '900', marginBottom: 6 },
  h2: { color: C.text, fontSize: 16, fontWeight: '900', marginTop: 8, marginBottom: 8 },
  p: { color: C.textMut, fontSize: 13, lineHeight: 18 },

  card: { backgroundColor: C.card, borderRadius: 16, padding: 14, borderWidth: 1.5, borderColor: C.accent },
  listItem: { backgroundColor: C.soft, borderRadius: 12, padding: 12, borderWidth: 1, borderColor: C.stroke, flexDirection: 'row', alignItems: 'center', gap: 12 },
  listIcon: { height: 44, width: 64, borderRadius: 10, backgroundColor: C.card, alignItems: 'center', justifyContent: 'center', marginRight: 10 },
  listIconText: { color: C.accent, fontSize: 18, fontWeight: '900' },
  itemTitle: { color: C.text, fontWeight: '800', fontSize: 14 },
  itemDesc: { color: C.textMut, fontSize: 12, marginTop: 2 },

  infoRow: { flexDirection: 'row', alignItems: 'center', backgroundColor: C.soft, borderRadius: 12, padding: 12, borderWidth: 1, borderColor: C.stroke },
  infoIcon: { height: 44, width: 44, borderRadius: 12, backgroundColor: C.card, alignItems: 'center', justifyContent: 'center', marginRight: 10 },
  infoIconTxt: { fontSize: 20, color: C.accent },

  label: { color: C.text, fontSize: 13, marginBottom: 6, fontWeight: '700' },
  input: {
    backgroundColor: C.inputBg, color: C.inputText, borderRadius: 10, padding: 12,
    borderWidth: 1, borderColor: C.inputBorder, marginBottom: 12,
  },

  searchBox: { flexDirection: 'row', alignItems: 'center', backgroundColor: C.card, borderRadius: 14, paddingHorizontal: 12, paddingVertical: 10, borderWidth: 1.5, borderColor: C.accent },
  searchIcon: { color: C.textMut, fontSize: 16, marginRight: 6 },
  searchInput: { flex: 1, color: C.text, fontSize: 14 },

  carreraRow: { flexDirection: 'row', alignItems: 'center', backgroundColor: C.card, borderRadius: 14, padding: 12, borderWidth: 1.5, borderColor: C.accent },
  carreraIcon: { height: 44, width: 44, borderRadius: 12, backgroundColor: C.soft, alignItems: 'center', justifyContent: 'center', marginRight: 10 },
  carreraIconTxt: { color: C.accent, fontSize: 18 },

  outlineBtn: { paddingHorizontal: 10, paddingVertical: 6, borderRadius: 10, borderWidth: 1.5, borderColor: C.accent },
  outlineBtnText: { color: C.text, fontWeight: '800', fontSize: 12 },

  stepRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 10 },
  stepBullet: { height: 28, width: 28, borderRadius: 14, backgroundColor: C.primary, borderWidth: 1.5, borderColor: C.accent, alignItems: 'center', justifyContent: 'center', marginRight: 10 },
  stepBulletTxt: { color: '#fff', fontWeight: '900', fontSize: 13 },

  checkRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 10 },
  checkbox: { height: 22, width: 22, borderRadius: 6, borderWidth: 2, borderColor: C.accent, backgroundColor: 'transparent', alignItems: 'center', justifyContent: 'center', marginRight: 10 },
  checkboxOn: { backgroundColor: C.primary, borderColor: C.accent },
  checkboxTick: { color: '#fff', fontSize: 14, fontWeight: '900' },
  checkLabel: { color: C.text, fontSize: 13 },

  keyDate: { paddingVertical: 8 },
  keyDateLine: { borderBottomWidth: 1, borderBottomColor: C.stroke },

  primaryBtn: { backgroundColor: C.primary, paddingHorizontal: 16, paddingVertical: 12, borderRadius: 16, borderWidth: 1.5, borderColor: C.accent },
  primaryBtnText: { color: '#fff', fontWeight: '800', fontSize: 13 },

  nav: {
    position: 'absolute', left: 0, right: 0, bottom: 0,
    borderTopWidth: 1, borderTopColor: C.stroke, backgroundColor: C.bg,
    flexDirection: 'row', justifyContent: 'space-around', paddingVertical: 8,
  },
  navItem: { alignItems: 'center', justifyContent: 'center' },
  navIcon: { color: C.textMut, fontSize: 16 },
  navLabel: { color: C.textMut, fontSize: 11, marginTop: 2, fontWeight: '800' },
  navActive: { color: C.accent },
});
