import { ScrollView, StyleSheet, View, Text } from 'react-native';
import { Image } from 'expo-image';
import { useColorScheme } from '@/hooks/use-color-scheme';

// ── Palette ──────────────────────────────────────────────
const C = {
  darkForest:  '#2F4F35',
  moss:        '#4F6B4D',
  sage:        '#708C71',
  lightSage:   '#A6B39F',
  offWhite:    '#F4F4F2',
  lightGray:   '#E5E5E5',
  charcoal:    '#2B2B2B',
  medGray:     '#6F6F6F',
};

const projects = [
  {
    title: 'JVJ 2BEG Refilling Sales System',
    tag: 'Website Application',
    image: require('@/assets/images/jvj.png'),
    language: 'Java',
    problem: 'A water refilling station needed a simple digital system to manage product orders and purchases.',
    solution: 'A straightforward sales interface with product selection, quantity input, payment mode, and purchase flow.',
    users: 'Store staff & walk-in customers',
  },
  {
    title: "Dyey En Di's Furniture Haven",
    tag: 'Website Application',
    image: require('@/assets/images/dyey-en-dis.png'),
    language: 'Java, MySQL',
    problem: 'A local furniture store needed a digital catalog for customers to browse and order products online.',
    solution: 'A category-based furniture catalog with sidebar navigation, order tracking, and a cart system.',
    users: 'Home buyers & interior design shoppers',
  },
  {
    title: 'Dampa sa Tabing Dagat',
    tag: 'Website Application',
    image: require('@/assets/images/dampa.png'),
    language: 'HTML, CSS, Bootstrap 5, JavaScript, PHP',
    problem: 'A beachfront staycation property had no website to attract and inform potential guests.',
    solution: 'A vibrant, photo-driven booking website with room listings, contact section, and a strong call-to-action.',
    users: 'Resort staff, owner, and guests',
  },
  {
    title: 'AUAG Jewelry Website',
    tag: 'Website Application',
    image: require('@/assets/images/auag.png'),
    language: 'Tailwind CSS, Laravel PHP',
    problem: 'A jewelry brand needed an elegant online presence to showcase their handcrafted collections.',
    solution: 'A luxury-styled landing page with a full-screen hero, collection gallery, and smooth navigation.',
    users: 'Store owner, staff & customers',
  },
];

export default function ProjectsScreen() {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';

  const bg          = isDark ? '#1A2E1D' : C.offWhite;
  const cardBg      = isDark ? '#263D2A' : '#FFFFFF';
  const cardBorder  = isDark ? '#3A5540' : C.lightGray;
  const previewBg   = isDark ? '#1E3323' : C.darkForest;
  const titleColor  = isDark ? C.offWhite : C.charcoal;
  const detailColor = isDark ? C.lightSage : C.medGray;
  const labelColor  = isDark ? C.sage : C.darkForest;
  const tagBg       = isDark ? '#3A5540' : '#E8EFE8';
  const tagColor    = isDark ? C.lightSage : C.moss;
  const numberColor = isDark ? '#3A5540' : '#EBF0E9';
  const numberText  = isDark ? C.lightSage : C.sage;

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: bg }]}
      showsVerticalScrollIndicator={false}
    >
      {/* ── Page Header ── */}
      <View style={styles.pageHeader}>
        <View style={styles.headerAccent} />
        <View>
          <Text style={[styles.headerLabel, { color: C.sage }]}>PORTFOLIO</Text>
          <Text style={[styles.headerTitle, { color: isDark ? C.offWhite : C.charcoal }]}>Projects</Text>
        </View>

      </View>

      {/* ── Project Cards ── */}
      {projects.map((p, idx) => (
        <View key={idx} style={[styles.card, { backgroundColor: cardBg, borderColor: cardBorder }]}>

          {/* Image preview */}
          <View style={[styles.preview, { backgroundColor: previewBg }]}>
            {p.image && (
              <Image source={p.image} style={styles.previewImage} contentFit="contain" />
            )}
          </View>

          {/* ── Card Body ── */}
          <View style={styles.cardBody}>

            {/* Title */}
            <Text style={[styles.cardTitle, { color: titleColor }]}>{p.title}</Text>

            {/* Language row */}
            <View style={[styles.langPill, { backgroundColor: isDark ? '#1E3323' : '#F0F4F0', borderColor: isDark ? '#3A5540' : '#D4E0D4' }]}>
              <View style={[styles.langDot, { backgroundColor: C.moss }]} />
              <Text style={[styles.langText, { color: isDark ? C.lightSage : C.moss }]}>{p.language}</Text>
            </View>

            {/* Divider */}
            <View style={[styles.divider, { backgroundColor: isDark ? '#3A5540' : C.lightGray }]} />

            {/* Detail rows */}
            {[
              { label: 'Problem',  value: p.problem,  icon: '⚠' },
              { label: 'Solution', value: p.solution, icon: '✦' },
              { label: 'Users',    value: p.users,    icon: '◈' },
            ].map(({ label, value, icon }) => (
              <View key={label} style={styles.detailRow}>
                <View style={[styles.detailIconBox, { backgroundColor: isDark ? '#1E3323' : '#EBF0E9' }]}>
                  <Text style={[styles.detailIcon, { color: C.sage }]}>{icon}</Text>
                </View>
                <View style={styles.detailContent}>
                  <Text style={[styles.detailLabel, { color: labelColor }]}>{label}</Text>
                  <Text style={[styles.detailText, { color: detailColor }]}>{value}</Text>
                </View>
              </View>
            ))}
          </View>

          {/* Bottom accent bar */}
          <View style={styles.cardFooter}>
            <View style={[styles.footerBar, { backgroundColor: C.moss }]} />
          </View>
        </View>
      ))}

      <View style={{ height: 80 }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingVertical: 24,
    paddingHorizontal: 16,
  },

  // ── Page Header ──
  pageHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
    gap: 12,
  },
  headerAccent: {
    width: 4,
    height: 36,
    borderRadius: 2,
    backgroundColor: C.moss,
  },
  headerLabel: {
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 1.6,
    marginBottom: 2,
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: '700',
    letterSpacing: 0.2,
  },

  // ── Card ──
  card: {
    borderRadius: 16,
    overflow: 'hidden',
    marginBottom: 20,
    borderWidth: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.08,
    shadowRadius: 10,
    elevation: 4,
  },

  // ── Preview ──
  preview: {
    width: '100%',
    height: 180,
    overflow: 'hidden',
  },
  previewImage: {
    width: '100%',
    height: '100%',
  },

  // ── Card Body ──
  cardBody: {
    padding: 16,
  },
  cardTitle: {
    fontSize: 15,
    fontWeight: '700',
    lineHeight: 22,
    marginBottom: 10,
    letterSpacing: 0.1,
  },

  // ── Language ──
  langPill: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    paddingVertical: 5,
    paddingHorizontal: 12,
    borderRadius: 999,
    borderWidth: 1,
    gap: 6,
    marginBottom: 14,
  },
  langDot: {
    width: 7,
    height: 7,
    borderRadius: 4,
  },
  langText: {
    fontSize: 11,
    fontWeight: '600',
  },

  // ── Divider ──
  divider: {
    height: 1,
    marginBottom: 14,
  },

  // ── Detail Rows ──
  detailRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 10,
    gap: 10,
  },
  detailIconBox: {
    width: 30,
    height: 30,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    flexShrink: 0,
    marginTop: 1,
  },
  detailIcon: {
    fontSize: 12,
  },
  detailContent: {
    flex: 1,
  },
  detailLabel: {
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 0.6,
    marginBottom: 2,
    textTransform: 'uppercase',
  },
  detailText: {
    fontSize: 13,
    lineHeight: 19,
  },

  // ── Footer accent ──
  cardFooter: {
    paddingHorizontal: 16,
    paddingBottom: 14,
  },
  footerBar: {
    height: 3,
    borderRadius: 2,
    width: 40,
  },
});