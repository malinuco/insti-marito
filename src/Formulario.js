// Formulario.js
import React, { useMemo, useState } from 'react';
import {
  Text,
  Modal,
  StyleSheet,
  View,
  TextInput,
  ScrollView,
  SafeAreaView,
  Pressable,
  KeyboardAvoidingView,
  Platform,
  TouchableWithoutFeedback,
  Keyboard,
  ActivityIndicator,
  Alert,
} from 'react-native';

const C = {
  bg: '#1a1333',
  card: '#24124d',
  text: '#ffffff',
  textMut: '#cfc8ff',
  accent: '#f7e017',
  primary: '#6d28d9',
  inputBg: '#ffffff',
  inputText: '#1a1333',
  inputBorder: '#f7e017',
};

export default function Formulario({
  modalVisible,
  setModalVisible,
  onSubmit,            // async (payload) => { ... }
  defaultValues = {},  // { nombre, correo, celular, motivo }
}) {
  const [form, setForm] = useState({
    nombre: defaultValues.nombre || '',
    correo: defaultValues.correo || '',
    celular: defaultValues.celular || '',
    motivo: defaultValues.motivo || '',
  });
  const [touched, setTouched] = useState({});
  const [loading, setLoading] = useState(false);

  const errors = useMemo(() => validate(form), [form]);
  const isValid = Object.keys(errors).length === 0;

  function setField(field, value) {
    setForm(prev => ({ ...prev, [field]: value }));
  }

  async function handleSubmit() {
    setTouched({ nombre: true, correo: true, celular: true });
    if (!isValid) return;

    try {
      setLoading(true);
      const payload = {
        ...form,
        submittedAt: new Date().toISOString(),
        source: 'App ISUJ',
      };
      if (typeof onSubmit === 'function') {
        await onSubmit(payload);
      } else {
        // Modo demo si no pasas onSubmit desde App.js
        console.log('Payload enviado:', payload);
      }
      Alert.alert('¡Inscripción enviada!', 'Nos pondremos en contacto muy pronto.');
      setForm({ nombre: '', correo: '', celular: '', motivo: '' });
      setTouched({});
      setModalVisible(false);
    } catch (e) {
      console.error(e);
      Alert.alert('Error', 'No pudimos enviar tu inscripción. Intenta nuevamente.');
    } finally {
      setLoading(false);
    }
  }

  function closeModal() {
    if (loading) return;
    if (form.nombre || form.correo || form.celular || form.motivo) {
      Alert.alert(
        'Descartar cambios',
        'Tienes datos sin enviar. ¿Seguro que deseas cerrar?',
        [
          { text: 'Cancelar', style: 'cancel' },
          { text: 'Cerrar', style: 'destructive', onPress: () => setModalVisible(false) },
        ],
      );
    } else {
      setModalVisible(false);
    }
  }

  return (
    <Modal
      animationType="fade"
      visible={modalVisible}
      onRequestClose={closeModal} // Soporta botón Back en Android
      transparent={false}
    >
      <SafeAreaView style={styles.container}>
        <KeyboardAvoidingView style={styles.flex} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
          <TouchableWithoutFeedback onPress={Keyboard.dismiss} accessible={false}>
            <ScrollView contentContainerStyle={styles.scrollPad}>
              <Text style={styles.titulo}>
                Inscripción al <Text style={styles.tituloBold}>Instituto Superior Universitario Japón</Text>
              </Text>

              <View style={styles.card}>
                {/* NOMBRE */}
                <Text style={styles.label}>
                  Nombre Completo <Text style={styles.req}>*</Text>
                </Text>
                <TextInput
                  style={[styles.input, touched.nombre && errors.nombre ? styles.inputError : null]}
                  placeholder="Tu nombre completo"
                  placeholderTextColor="#a3a3a3"
                  value={form.nombre}
                  onChangeText={v => setField('nombre', v)}
                  onBlur={() => setTouched(t => ({ ...t, nombre: true }))}
                  textContentType="name"
                  returnKeyType="next"
                  autoCapitalize="words"
                  accessibilityLabel="Nombre completo"
                />
                {touched.nombre && errors.nombre ? <Text style={styles.errorText}>{errors.nombre}</Text> : null}

                {/* CORREO */}
                <Text style={styles.label}>
                  Correo Electrónico <Text style={styles.req}>*</Text>
                </Text>
                <TextInput
                  style={[styles.input, touched.correo && errors.correo ? styles.inputError : null]}
                  placeholder="tu@correo.com"
                  placeholderTextColor="#a3a3a3"
                  keyboardType="email-address"
                  autoCapitalize="none"
                  autoCorrect={false}
                  value={form.correo}
                  onChangeText={v => setField('correo', v)}
                  onBlur={() => setTouched(t => ({ ...t, correo: true }))}
                  textContentType="emailAddress"
                  returnKeyType="next"
                  accessibilityLabel="Correo electrónico"
                />
                {touched.correo && errors.correo ? <Text style={styles.errorText}>{errors.correo}</Text> : null}

                {/* CELULAR */}
                <Text style={styles.label}>
                  Número de Celular <Text style={styles.req}>*</Text>
                </Text>
                <TextInput
                  style={[styles.input, touched.celular && errors.celular ? styles.inputError : null]}
                  placeholder="Tu número de celular"
                  placeholderTextColor="#a3a3a3"
                  keyboardType="phone-pad"
                  inputMode="numeric"
                  value={form.celular}
                  onChangeText={v => setField('celular', digitsOnly(v))}
                  onBlur={() => setTouched(t => ({ ...t, celular: true }))}
                  textContentType="telephoneNumber"
                  returnKeyType="next"
                  maxLength={15}
                  accessibilityLabel="Número de celular"
                />
                {touched.celular && errors.celular ? <Text style={styles.errorText}>{errors.celular}</Text> : null}

                {/* MOTIVO (opcional) */}
                <Text style={styles.label}>¿Por qué te interesa el Instituto? (opcional)</Text>
                <TextInput
                  style={[styles.input, styles.inputMultiline]}
                  placeholder="Cuéntanos tu interés"
                  placeholderTextColor="#a3a3a3"
                  multiline
                  value={form.motivo}
                  onChangeText={v => setField('motivo', v)}
                  accessibilityLabel="Motivo de interés"
                />

                <Text style={styles.helperText}>* Campos obligatorios</Text>
              </View>

              <Pressable
                style={[styles.btnPrimary, (!isValid || loading) ? styles.btnDisabled : null]}
                onPress={handleSubmit}
                disabled={!isValid || loading}
                accessibilityRole="button"
                accessibilityLabel="Enviar inscripción"
              >
                {loading ? <ActivityIndicator size="small" color="#fff" /> : <Text style={styles.btnPrimaryText}>Enviar Inscripción</Text>}
              </Pressable>

              <Pressable
                style={styles.btnSecondary}
                onPress={closeModal}
                accessibilityRole="button"
                accessibilityLabel="Cerrar formulario"
              >
                <Text style={styles.btnSecondaryText}>Cerrar</Text>
              </Pressable>
            </ScrollView>
          </TouchableWithoutFeedback>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </Modal>
  );
}

/* ---------- Helpers ---------- */
function validate({ nombre, correo, celular }) {
  const errs = {};
  const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/i;

  if (!nombre?.trim()) errs.nombre = 'El nombre es obligatorio.';
  if (!correo?.trim()) errs.correo = 'El correo es obligatorio.';
  else if (!emailRe.test(correo.trim())) errs.correo = 'Ingresa un correo válido.';

  const digits = (celular || '').replace(/\D/g, '');
  if (!digits) errs.celular = 'El número de celular es obligatorio.';
  else if (digits.length < 7) errs.celular = 'Ingresa un número válido (mín. 7 dígitos).';

  return errs;
}

function digitsOnly(v) {
  return (v || '').replace(/\D/g, '');
}

/* ---------- Styles ---------- */
const styles = StyleSheet.create({
  flex: { flex: 1 },
  scrollPad: { paddingBottom: 32 },
  container: { flex: 1, backgroundColor: C.bg },
  titulo: {
    textAlign: 'center',
    fontSize: 22,
    fontWeight: '900',
    color: C.text,
    marginTop: 24,
    marginBottom: 8,
    paddingHorizontal: 16,
  },
  tituloBold: {
    color: C.accent,
    fontWeight: '900',
  },
  card: {
    marginVertical: 16,
    marginHorizontal: 20,
    backgroundColor: C.card,
    borderRadius: 16,
    padding: 16,
    borderWidth: 1.5,
    borderColor: C.accent,
  },
  label: { color: C.text, fontSize: 13, marginBottom: 6, fontWeight: '700' },
  req: { color: C.accent, fontWeight: '900' },
  input: {
    backgroundColor: C.inputBg,
    color: C.inputText,
    borderRadius: 10,
    padding: 12,
    borderWidth: 1,
    borderColor: C.inputBorder,
    marginBottom: 10,
  },
  inputMultiline: {
    height: 100,
    textAlignVertical: 'top',
    marginBottom: 12,
  },
  inputError: { borderColor: '#ff6b6b' },
  errorText: { color: '#ffb4b4', fontSize: 12, marginBottom: 8 },
  helperText: { color: C.textMut, fontSize: 12, marginTop: 4 },

  btnPrimary: {
    backgroundColor: C.primary,
    paddingVertical: 14,
    paddingHorizontal: 24,
    borderRadius: 16,
    borderWidth: 1.5,
    borderColor: C.accent,
    alignSelf: 'center',
    minWidth: 220,
    marginTop: 6,
  },
  btnDisabled: { opacity: 0.6 },
  btnPrimaryText: { color: '#fff', textAlign: 'center', fontWeight: '900', fontSize: 14 },
  btnSecondary: {
    backgroundColor: '#fff',
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 16,
    borderWidth: 2,
    borderColor: C.primary,
    alignSelf: 'center',
    marginTop: 10,
    marginBottom: 24,
    minWidth: 180,
  },
  btnSecondaryText: { color: C.primary, textAlign: 'center', fontWeight: '800', fontSize: 14 },
});
