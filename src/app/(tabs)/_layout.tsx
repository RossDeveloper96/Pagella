import { Tabs } from 'expo-router';
import { View, Pressable, Text, StyleSheet, useWindowDimensions } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { CalendarIcon, TrophyNavIcon, UserIcon, PlusIcon } from '@/components/icons';
import { Brand } from '@/components/layout/Brand';
import { openCreateSheet } from '@/lib/createMatch';
import { Colors } from '@/constants/Colors';
import { FontFamily } from '@/constants/Typography';
import { Breakpoints, Shadow } from '@/constants/Layout';

function TabBarIcon({ name, color }: { name: string; color: string }) {
  switch (name) {
    case 'index': return <CalendarIcon color={color} />;
    case 'classifica': return <TrophyNavIcon color={color} />;
    case 'profilo': return <UserIcon color={color} />;
    default: return null;
  }
}

function CustomTabBar({ state, descriptors, navigation }: any) {
  const insets = useSafeAreaInsets();
  const { width } = useWindowDimensions();
  const isDesktop = width >= Breakpoints.desktop;

  if (isDesktop) {
    return (
      <View style={styles.sidebar}>
        <View style={styles.sbBrand}>
          <Brand />
        </View>
        <View style={styles.sbNav}>
          {state.routes.map((route: any, index: number) => {
            const { options } = descriptors[route.key];
            const isFocused = state.index === index;
            const onPress = () => navigation.navigate(route.name);
            const label = options.title ?? route.name;
            const color = isFocused ? Colors.green : Colors.muted;

            return (
              <Pressable
                key={route.key}
                onPress={onPress}
                style={[styles.navlink, isFocused && styles.navlinkActive]}
              >
                <TabBarIcon name={route.name} color={color} />
                <Text style={[styles.navlinkText, { color }]}>{label}</Text>
              </Pressable>
            );
          })}
          <Pressable style={styles.navlinkCreate} onPress={() => { navigation.navigate('index'); openCreateSheet(); }}>
            <PlusIcon size={20} color="#04140D" />
            <Text style={styles.navlinkCreateText}>Crea partita</Text>
          </Pressable>
        </View>
      </View>
    );
  }

  return (
    <View style={[styles.nav, { paddingBottom: 10 + insets.bottom }]}>
      {state.routes.map((route: any, index: number) => {
        const { options } = descriptors[route.key];
        const isFocused = state.index === index;
        const onPress = () => navigation.navigate(route.name);
        const label = options.title ?? route.name;
        const color = isFocused ? Colors.green : Colors.faint;

        if (index === 1) {
          return (
            <View key="fab-group" style={styles.fabGroup}>
              <Pressable onPress={onPress} style={[styles.navbtn]}>
                <TabBarIcon name={route.name} color={color} />
                <Text style={[styles.navLabel, { color }]}>{label}</Text>
              </Pressable>
              <Pressable style={styles.fab} onPress={() => { navigation.navigate('index'); openCreateSheet(); }}>
                <LinearGradient
                  colors={[Colors.green, '#0FAE73']}
                  start={{ x: 0.2, y: 0.1 }}
                  end={{ x: 0.8, y: 0.9 }}
                  style={styles.fabGrad}
                >
                  <PlusIcon size={28} color="#04140D" />
                </LinearGradient>
              </Pressable>
            </View>
          );
        }

        return (
          <Pressable key={route.key} onPress={onPress} style={styles.navbtn}>
            <TabBarIcon name={route.name} color={color} />
            <Text style={[styles.navLabel, { color }]}>{label}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}

export default function TabsLayout() {
  const { width } = useWindowDimensions();
  const isDesktop = width >= Breakpoints.desktop;

  return (
    <View style={[styles.app, isDesktop && styles.appDesktop]}>
      <Tabs
        tabBar={(props) => <CustomTabBar {...props} />}
        screenOptions={{
          headerShown: false,
          tabBarStyle: { display: 'none' },
          sceneStyle: { backgroundColor: Colors.ink },
        }}
        >
        <Tabs.Screen name="index" options={{ title: 'Partite' }} />
        <Tabs.Screen name="classifica" options={{ title: 'Classifica' }} />
        <Tabs.Screen name="profilo" options={{ title: 'Profilo' }} />
      </Tabs>
    </View>
  );
}

const styles = StyleSheet.create({
  app: {
    flex: 1,
    maxWidth: 460,
    alignSelf: 'center',
    width: '100%',
    backgroundColor: Colors.ink,
  },
  appDesktop: {
    maxWidth: 1180,
    flexDirection: 'row',
    borderWidth: 1,
    borderColor: Colors.line,
    borderRadius: 28,
    overflow: 'hidden',
    marginVertical: 18,
    height: 'auto',
  },
  mainCol: {
    flex: 1,
    borderLeftWidth: 1,
    borderLeftColor: Colors.line,
    backgroundColor: Colors.ink,
  },

  // Mobile bottom nav
  nav: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    paddingTop: 10,
    paddingHorizontal: 14,
    backgroundColor: Colors.ink,
    zIndex: 30,
  },
  navbtn: {
    alignItems: 'center',
    gap: 3,
    paddingVertical: 6,
    paddingHorizontal: 14,
  },
  navLabel: {
    fontFamily: FontFamily.bodySemiBold,
    fontSize: 10,
    letterSpacing: 0.3,
  },
  fabGroup: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  fab: {
    marginTop: -22,
    ...Shadow.green,
  },
  fabGrad: {
    width: 56,
    height: 56,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },

  // Desktop sidebar
  sidebar: {
    width: 252,
    paddingVertical: 22,
    paddingHorizontal: 16,
    backgroundColor: 'rgba(8,11,20,0.5)',
  },
  sbBrand: {
    marginHorizontal: 8,
    marginBottom: 18,
  },
  sbNav: {
    gap: 4,
  },
  navlink: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 13,
    paddingVertical: 12,
    paddingHorizontal: 14,
    borderRadius: 13,
  },
  navlinkActive: {
    backgroundColor: 'rgba(25,208,139,0.12)',
  },
  navlinkText: {
    fontFamily: FontFamily.bodySemiBold,
    fontSize: 15,
  },
  navlinkCreate: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    marginTop: 10,
    paddingVertical: 12,
    paddingHorizontal: 14,
    borderRadius: 13,
    backgroundColor: Colors.green,
  },
  navlinkCreateText: {
    fontFamily: FontFamily.bodySemiBold,
    fontSize: 15,
    color: '#04140D',
  },
});
