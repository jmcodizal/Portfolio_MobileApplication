import { ScrollView, StyleSheet, View, Text, TouchableOpacity, Linking, Modal } from 'react-native';
import { Image } from 'expo-image';
import { ThemedText } from '@/components/themed-text';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { useState } from 'react';

// ── Palette ──────────────────────────────────────────────
const C = {
  darkForest:  '#2F4F35',   // sidebar / deep panels
  moss:        '#4F6B4D',   // buttons, active icons
  sage:        '#708C71',   // borders, secondary elements
  lightSage:   '#A6B39F',   // subtle accents, dots
  offWhite:    '#F4F4F2',   // page background
  lightGray:   '#E5E5E5',   // cards, dividers
  charcoal:    '#2B2B2B',   // headings, primary text
  medGray:     '#6F6F6F',   // body text
};

export default function HomeScreen() {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';
  const [showContactModal, setShowContactModal] = useState(false);
  const [showEmailModal, setShowEmailModal] = useState(false);
  const [showPhoneModal, setShowPhoneModal] = useState(false);

  const skills = [
    'HTML', 'CSS', 'Bootstrap', 'Tailwind',
    'JavaScript', 'Python', 'Java', 'MySQL', 'Figma', 'Git',
  ];

  // Dark-mode overrides
  const bg        = isDark ? C.darkForest : C.offWhite;
  const cardBg    = isDark ? '#263D2A'    : '#FFFFFF';
  const textPri   = isDark ? C.offWhite   : C.charcoal;
  const textSec   = isDark ? C.lightSage  : C.medGray;
  const divider   = isDark ? '#3A5540'    : C.lightGray;
  const badgeBg   = isDark ? '#1E3323'    : C.offWhite;
  const badgeBorder = isDark ? '#3A5540'  : C.lightGray;

  return (
    <View style={{ flex: 1 }}>
      <ScrollView
        style={[styles.container, { backgroundColor: bg }]}
        showsVerticalScrollIndicator={true}
        scrollIndicatorInsets={{ right: 1 }}
      >
        {/* Profile Card */}
        <View style={[styles.profileCard, { backgroundColor: cardBg }]}>

          {/* ── Dark green banner ── */}
          <View style={styles.banner}>
            <View style={styles.avatarWrapper}>
              <View style={styles.avatarCircleBg} />
              <View style={styles.avatarRing}>
                <Image
                  source={require('@/assets/images/photo_2026-01-02_14-41-47.jpg')}
                  style={styles.picture}
                />
              </View>
            </View>
            <Text style={styles.name}>Jessa Mae Codizal</Text>
            <Text style={styles.title}>Full Stack Developer · Mobile & Web</Text>
          </View>

          {/* About */}
          <View style={[styles.divider, { backgroundColor: divider }]} />
          <Text style={[styles.label, { color: C.sage }]}>ABOUT ME</Text>
          <Text style={[styles.body, { color: textSec }]}>
            Motivated Full Stack Developer with strong foundational skills in programming, web development,
            and software design. Experienced in creating functional front-end and back-end applications
            using HTML, CSS, Bootstrap, JavaScript, Java, Python, and MySQL. Eager to further develop
            full-stack capabilities and contribute to real-world software solutions.
          </Text>

          {/* Skills */}
          <View style={[styles.divider, { backgroundColor: divider }]} />
          <Text style={[styles.label, { color: C.sage }]}>SKILLS MATRIX</Text>
          <View style={styles.skillsGrid}>
            {skills.map((s, i) => (
              <View
                key={i}
                style={[styles.badge, { backgroundColor: badgeBg, borderColor: badgeBorder }]}
              >
                <View style={[styles.dot, { backgroundColor: C.moss }]} />
                <Text style={[styles.badgeText, { color: isDark ? C.lightSage : C.darkForest }]}>{s}</Text>
              </View>
            ))}
          </View>

          {/* Contact */}
          <View style={[styles.divider, { backgroundColor: divider }]} />
          <Text style={[styles.label, { color: C.sage }]}>GET IN TOUCH</Text>
          <TouchableOpacity
            style={styles.contactBtn}
            onPress={() => setShowContactModal(true)}
            activeOpacity={0.82}
          >
            <Text style={styles.contactBtnEmoji}>📞</Text>
            <Text style={styles.contactBtnText}>Contact me</Text>
          </TouchableOpacity>

          <View style={{ height: 32 }} />
        </View>
      </ScrollView>

      {/* ── Contact Modal ── */}
      <Modal visible={showContactModal} transparent animationType="fade" onRequestClose={() => setShowContactModal(false)}>
        <View style={styles.overlay}>
          <View style={styles.modal}>
            <Text style={styles.modalEmoji}>✉️</Text>
            <Text style={styles.modalTitle}>Let's connect</Text>
            <Text style={styles.modalBody}>
              Reach out via LinkedIn, email, or call. I'm happy to discuss opportunities and usually reply within a day.
            </Text>

            <View style={styles.modalRow}>
              <TouchableOpacity style={styles.chip} onPress={() => { Linking.openURL('https://www.linkedin.com/in/jessa-mae-codizal'); setShowContactModal(false); }}>
                <Text style={styles.chipText}>LinkedIn</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.chip} onPress={() => { setShowContactModal(false); setShowEmailModal(true); }}>
                <Text style={styles.chipText}>Gmail</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.chip} onPress={() => { setShowContactModal(false); setShowPhoneModal(true); }}>
                <Text style={styles.chipText}>Phone</Text>
              </TouchableOpacity>
            </View>

            <TouchableOpacity style={styles.modalBtn} onPress={() => setShowContactModal(false)}>
              <Text style={styles.modalBtnText}>Got it</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      {/* ── Email Modal ── */}
      <Modal visible={showEmailModal} transparent animationType="fade" onRequestClose={() => setShowEmailModal(false)}>
        <View style={styles.overlay}>
          <View style={styles.modal}>
            <Text style={styles.modalEmoji}>📧</Text>
            <Text style={styles.modalTitle}>Email me</Text>
            <Text style={styles.modalBody}>You can reach me at:</Text>
            <View style={styles.pill}>
              <Text style={styles.pillText}>jessamcodizal@gmail.com</Text>
            </View>
            <TouchableOpacity style={styles.modalBtn} onPress={() => setShowEmailModal(false)}>
              <Text style={styles.modalBtnText}>Close</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      {/* ── Phone Modal ── */}
      <Modal visible={showPhoneModal} transparent animationType="fade" onRequestClose={() => setShowPhoneModal(false)}>
        <View style={styles.overlay}>
          <View style={styles.modal}>
            <Text style={styles.modalEmoji}>📱</Text>
            <Text style={styles.modalTitle}>Call me</Text>
            <Text style={styles.modalBody}>You can reach me at:</Text>
            <View style={styles.pill}>
              <Text style={styles.pillText}>0945 376 4710</Text>
            </View>
            <TouchableOpacity style={styles.modalBtn} onPress={() => setShowPhoneModal(false)}>
              <Text style={styles.modalBtnText}>Close</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingVertical: 20,
    paddingHorizontal: 16,
  },

  // ── Card ──
  profileCard: {
    borderRadius: 20,
    padding: 24,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 10,
    elevation: 4,
  },

  // ── Banner ──
  banner: {
    backgroundColor: C.darkForest,
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
    marginHorizontal: -24,
    marginTop: -24,
    paddingTop: 36,
    paddingBottom: 28,
    paddingHorizontal: 24,
    alignItems: 'center',
    marginBottom: 8,
  },

  // ── Avatar ──
  avatarWrapper: {
    alignSelf: 'center',
    width: 110,
    height: 110,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  avatarCircleBg: {
    position: 'absolute',
    width: 110,
    height: 110,
    borderRadius: 55,
    backgroundColor: C.moss,
  },
  avatarRing: {
    width: 88,
    height: 88,
    borderRadius: 44,
    borderWidth: 3,
    borderColor: C.offWhite,
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'hidden',
  },
  picture: {
    width: 82,
    height: 82,
    borderRadius: 41,
  },

  // ── Typography ──
  name: {
    fontSize: 22,
    fontWeight: '700',
    textAlign: 'center',
    marginBottom: 4,
    letterSpacing: 0.2,
    color: C.offWhite,
  },
  title: {
    fontSize: 13,
    textAlign: 'center',
    marginBottom: 4,
    letterSpacing: 0.3,
    color: C.lightSage,
  },
  label: {
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 1.4,
    marginBottom: 10,
  },
  body: {
    fontSize: 13,
    lineHeight: 21,
  },

  // ── Divider ──
  divider: {
    height: 1,
    marginVertical: 18,
  },

  // ── Skills ──
  skillsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 7,
    paddingHorizontal: 13,
    borderRadius: 999,
    borderWidth: 1,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: 7,
  },
  badgeText: {
    fontSize: 12,
    fontWeight: '600',
  },

  // ── Contact Button ──
  contactBtn: {
    flexDirection: 'row',
    backgroundColor: C.moss,
    borderRadius: 25,
    paddingVertical: 14,
    paddingHorizontal: 28,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: C.darkForest,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 8,
    elevation: 4,
  },
  contactBtnEmoji: {
    fontSize: 17,
    marginRight: 8,
  },
  contactBtnText: {
    fontSize: 14,
    fontWeight: '600',
    color: C.offWhite,
    letterSpacing: 0.3,
  },

  // ── Modals ──
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.55)',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 24,
  },
  modal: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    paddingVertical: 32,
    paddingHorizontal: 24,
    alignItems: 'center',
    maxWidth: 320,
    width: '100%',
  },
  modalEmoji: {
    fontSize: 40,
    marginBottom: 14,
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: C.darkForest,
    marginBottom: 10,
    textAlign: 'center',
  },
  modalBody: {
    fontSize: 13,
    lineHeight: 19,
    color: C.medGray,
    textAlign: 'center',
    marginBottom: 18,
  },
  modalRow: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 16,
    width: '100%',
  },
  chip: {
    flex: 1,
    borderWidth: 1,
    borderColor: C.lightGray,
    borderRadius: 8,
    paddingVertical: 9,
    alignItems: 'center',
  },
  chipText: {
    fontSize: 11,
    fontWeight: '600',
    color: C.darkForest,
  },
  modalBtn: {
    backgroundColor: C.darkForest,
    borderRadius: 25,
    paddingVertical: 13,
    width: '100%',
    alignItems: 'center',
  },
  modalBtnText: {
    fontSize: 14,
    fontWeight: '600',
    color: C.offWhite,
    letterSpacing: 0.3,
  },

  // ── Info Pill (email/phone) ──
  pill: {
    backgroundColor: '#EFF3EE',
    borderRadius: 999,
    paddingVertical: 10,
    paddingHorizontal: 22,
    marginBottom: 24,
    borderWidth: 1,
    borderColor: C.lightSage,
  },
  pillText: {
    fontSize: 14,
    fontWeight: '600',
    color: C.darkForest,
    textAlign: 'center',
  },
});