import React, { useEffect, useMemo, useState } from 'react';
import {
  SafeAreaView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

const clamp = (value, min, max) => Math.min(Math.max(value, min), max);

const moodByStats = (hunger, happiness) => {
  if (hunger >= 80) {
    return {
      mood: 'Acil yemek istiyor',
      face: '(T_T)',
      top: '#43263C',
      bottom: '#2D172F',
      accent: '#FF6B6B',
    };
  }

  if (happiness <= 25) {
    return {
      mood: 'Biraz ilgi bekliyor',
      face: '(-_-)',
      top: '#3E2C4F',
      bottom: '#281D34',
      accent: '#F7B267',
    };
  }

  if (happiness >= 75 && hunger <= 35) {
    return {
      mood: 'Mutlu ve tok',
      face: '(^_^)',
      top: '#13445F',
      bottom: '#0E3048',
      accent: '#2EC4B6',
    };
  }

  return {
    mood: 'Oyuncu modunda',
    face: '(o_o)',
    top: '#173E60',
    bottom: '#122F48',
    accent: '#4CC9F0',
  };
};

function StatBar({ label, value, color, inverse = false }) {
  const safeValue = clamp(value, 0, 100);
  const fillPercent = inverse ? 100 - safeValue : safeValue;

  return (
    <View style={styles.statWrap}>
      <View style={styles.rowBetween}>
        <Text style={styles.statLabel}>{label}</Text>
        <Text style={styles.statValue}>{safeValue}%</Text>
      </View>
      <View style={styles.track}>
        <View style={[styles.fill, { width: `${fillPercent}%`, backgroundColor: color }]} />
      </View>
    </View>
  );
}

function PrimaryButton({ label, onPress, color = '#4CC9F0' }) {
  return (
    <TouchableOpacity activeOpacity={0.9} onPress={onPress} style={[styles.btn, { backgroundColor: color }]}>
      <Text style={styles.btnText}>{label}</Text>
    </TouchableOpacity>
  );
}

function GameStatsHeader({ hunger, happiness }) {
  return (
    <View style={styles.gameHud}>
      <Text style={styles.hudTitle}>Canli Durum</Text>
      <StatBar label="Aclik" value={hunger} color="#FF6B6B" />
      <StatBar label="Mutluluk" value={happiness} color="#2EC4B6" />
      {happiness <= 50 ? <GrumpyAlert /> : null}
    </View>
  );
}

function GrumpyAlert() {
  return (
    <View style={styles.grumpyBox}>
      <Text style={styles.grumpyTitle}>{'(>_<) Huysuz Mod'}</Text>
      <Text style={styles.grumpyText}>Mutluluk 50 ve altinda. Kedi huysuzlandi, biraz besleyip sakinlestir.</Text>
    </View>
  );
}

function HomeScreen({ onStartSim }) {
  return (
    <View style={styles.centeredPage}>
      <Text style={styles.title}>My Talking Pixel</Text>
      <Text style={styles.subtitle}>Kedi bakim simulasyonu + mini oyunlar</Text>

        <View style={styles.card}>
        <Text style={styles.catIcon}>🐱</Text>
        <Text style={styles.petName}>Pixel seni bekliyor</Text>
        <Text style={styles.moodText}>Basla ve gunluk bakim dongusunu yonet.</Text>

        <View style={styles.stackGap}>
          <PrimaryButton label="Oyna" onPress={onStartSim} color="#2EC4B6" />
        </View>
      </View>
    </View>
  );
}

function CareSimulationScreen({
  petName,
  petType,
  hunger,
  happiness,
  combo,
  onBack,
  onFeed,
  onPlay,
}) {
  const mood = useMemo(() => moodByStats(hunger, happiness), [hunger, happiness]);

  return (
    <View style={[styles.centeredPage, { backgroundColor: mood.bottom }]}>
      <View style={[styles.bgTop, { backgroundColor: mood.top }]} />
      <View style={[styles.orb, styles.orbA, { backgroundColor: `${mood.accent}50` }]} />

      <Text style={styles.title}>Bakim Simulasyonu</Text>
      <Text style={styles.subtitle}>{petName} ({petType})</Text>

      <View style={[styles.card, { backgroundColor: mood.top }]}>
        <View style={styles.rowBetween}>
          <Text style={styles.catIcon}>{mood.face === '(T_T)' ? '😿' : '🐱'}</Text>
          <View style={[styles.pill, { borderColor: mood.accent }]}>
            <Text style={[styles.pillText, { color: mood.accent }]}>{petType.toUpperCase()}</Text>
          </View>
        </View>

        <Text style={styles.petName}>{petName}</Text>
        <Text style={styles.moodText}>{mood.mood}</Text>
        {happiness <= 50 ? <GrumpyAlert /> : null}

        <View style={styles.statsBox}>
          <StatBar label="Aclik" value={hunger} color="#FF6B6B" />
          <StatBar label="Mutluluk" value={happiness} color="#2EC4B6" />
        </View>

        <Text style={styles.combo}>Bakim kombosu: {combo}</Text>

        <View style={styles.rowGap}>
          <PrimaryButton label="Besle" onPress={onFeed} color={mood.accent} />
          <PrimaryButton label="Oyna" onPress={onPlay} color="#8ECAE6" />
        </View>
      </View>

      <View style={styles.rowGap}>
        <PrimaryButton label="Ana Menu" onPress={onBack} color="#FFD166" />
      </View>
    </View>
  );
}

function LaserCatchGame({ onBack, onCatchSuccess, onSwitchGame, hunger, happiness }) {
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(20);
  const [laser, setLaser] = useState({ x: 130, y: 140 });
  const tooHungry = hunger >= 100;

  useEffect(() => {
    if (timeLeft <= 0) {
      return undefined;
    }

    const timer = setInterval(() => {
      setTimeLeft((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [timeLeft]);

  useEffect(() => {
    if (timeLeft <= 0) {
      return undefined;
    }

    const mover = setInterval(() => {
      setLaser({
        x: Math.floor(Math.random() * 250),
        y: Math.floor(Math.random() * 250),
      });
    }, 700);

    return () => clearInterval(mover);
  }, [timeLeft]);

  useEffect(() => {
    if (!tooHungry) {
      return undefined;
    }

    const redirectTimer = setTimeout(() => {
      onBack();
    }, 1400);

    return () => clearTimeout(redirectTimer);
  }, [tooHungry, onBack]);

  const catchLaser = () => {
    if (timeLeft <= 0 || tooHungry) {
      return;
    }

    setScore((prev) => prev + 1);
    onCatchSuccess();
    setLaser({
      x: Math.floor(Math.random() * 250),
      y: Math.floor(Math.random() * 250),
    });
  };

  const restart = () => {
    setScore(0);
    setTimeLeft(20);
  };

  return (
    <View style={styles.centeredPage}>
      <Text style={styles.title}>Lazer Yakalama</Text>
      <Text style={styles.subtitle}>Kirmizi noktayi yakala, skor topla</Text>
      <GameStatsHeader hunger={hunger} happiness={happiness} />

      <View style={styles.card}>
        <View style={styles.rowBetween}>
          <Text style={styles.meta}>Sure: {timeLeft}s</Text>
          <Text style={styles.meta}>Skor: {score}</Text>
        </View>
        {tooHungry ? (
          <View style={styles.warningBox}>
            <Text style={styles.warningText}>Kedi acken oynayamaz. Besleme alanina donuluyor...</Text>
          </View>
        ) : null}

        <View style={styles.gameArea}>
          <Text style={styles.catGameIcon}>🐱</Text>

          <TouchableOpacity
            activeOpacity={0.85}
            onPress={catchLaser}
            style={[styles.laser, { left: laser.x, top: laser.y }]}
          />
        </View>

        <View style={styles.rowGap}>
          {timeLeft <= 0 ? <PrimaryButton label="Yeniden Baslat" onPress={restart} color="#2EC4B6" /> : null}
          <PrimaryButton label="Pati Reflexe Gec" onPress={onSwitchGame} color="#9BDB4D" />
          <PrimaryButton label="Simulasyona Don" onPress={onBack} color="#FFD166" />
        </View>
      </View>
    </View>
  );
}

function PawReflexGame({ onBack, onSwitchGame, onHitSuccess, hunger, happiness }) {
  const [target, setTarget] = useState(1);
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(15);
  const tooHungry = hunger >= 100;

  useEffect(() => {
    if (timeLeft <= 0) {
      return undefined;
    }

    const timer = setInterval(() => {
      setTimeLeft((prev) => prev - 1);
      setTarget(Math.floor(Math.random() * 3));
    }, 900);

    return () => clearInterval(timer);
  }, [timeLeft]);

  useEffect(() => {
    if (!tooHungry) {
      return undefined;
    }

    const redirectTimer = setTimeout(() => {
      onBack();
    }, 1400);

    return () => clearTimeout(redirectTimer);
  }, [tooHungry, onBack]);

  const hit = (index) => {
    if (timeLeft <= 0 || tooHungry) {
      return;
    }

    if (index === target) {
      setScore((prev) => prev + 1);
      onHitSuccess();
      setTarget(Math.floor(Math.random() * 3));
    }
  };

  const restart = () => {
    setScore(0);
    setTimeLeft(15);
    setTarget(1);
  };

  return (
    <View style={styles.centeredPage}>
      <Text style={styles.title}>Pati Reflex</Text>
      <Text style={styles.subtitle}>Parlayan kutuya hizlica bas</Text>
      <GameStatsHeader hunger={hunger} happiness={happiness} />

      <View style={styles.card}>
        <View style={styles.rowBetween}>
          <Text style={styles.meta}>Sure: {timeLeft}s</Text>
          <Text style={styles.meta}>Skor: {score}</Text>
        </View>
        {tooHungry ? (
          <View style={styles.warningBox}>
            <Text style={styles.warningText}>Kedi acken oynayamaz. Besleme alanina donuluyor...</Text>
          </View>
        ) : null}

        <View style={styles.reflexRow}>
          {[0, 1, 2].map((item) => (
            <TouchableOpacity
              key={item}
              activeOpacity={0.9}
              onPress={() => hit(item)}
              style={[styles.reflexBox, item === target ? styles.reflexActive : null]}
            >
              <Text style={styles.reflexText}>{item === target ? 'PATI!' : '...'}</Text>
            </TouchableOpacity>
          ))}
        </View>

        <View style={styles.rowGap}>
          {timeLeft <= 0 ? <PrimaryButton label="Yeniden Baslat" onPress={restart} color="#2EC4B6" /> : null}
          <PrimaryButton label="Lazer Oyununa Gec" onPress={onSwitchGame} color="#FF6B6B" />
          <PrimaryButton label="Simulasyona Don" onPress={onBack} color="#FFD166" />
        </View>
      </View>
    </View>
  );
}

function GameHubScreen({ onBack, onLaser, onPaw }) {
  return (
    <View style={styles.centeredPage}>
      <Text style={styles.title}>Oyun Merkezi</Text>
      <Text style={styles.subtitle}>Pixel icin mini challenge sec</Text>

      <View style={styles.card}>
        <Text style={styles.petName}>Mini Oyunlar</Text>
        <Text style={styles.moodText}>Lazer ve refleks oyunlari burada.</Text>

        <View style={styles.stackGap}>
          <PrimaryButton label="Lazer Yakalama" onPress={onLaser} color="#FF6B6B" />
          <PrimaryButton label="Pati Reflex" onPress={onPaw} color="#9BDB4D" />
          <PrimaryButton label="Ana Menu" onPress={onBack} color="#FFD166" />
        </View>
      </View>
    </View>
  );
}

export default function App() {
  const [screen, setScreen] = useState('home');
  const [hunger, setHunger] = useState(45);
  const [happiness, setHappiness] = useState(65);
  const [combo, setCombo] = useState(0);

  useEffect(() => {
    if (hunger <= 70 || happiness <= 50) {
      return undefined;
    }

    const decayTimer = setInterval(() => {
      setHappiness((prev) => (prev <= 50 ? 50 : Math.max(50, prev - 8)));
    }, 1000);

    return () => clearInterval(decayTimer);
  }, [hunger, happiness]);

  const handleFeed = () => {
    setHunger((prev) => clamp(prev - 20, 0, 100));
    setHappiness((prev) => clamp(prev + 6, 0, 100));
    setCombo((prev) => prev + 1);
  };

  const handleGamePlayed = () => {
    setHappiness((prev) => clamp(prev + 12, 0, 100));
    setHunger((prev) => clamp(prev + 8, 0, 100));
    setCombo((prev) => prev + 1);
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" />

      {screen === 'home' ? <HomeScreen onStartSim={() => setScreen('care')} /> : null}
      {screen === 'care' ? (
        <CareSimulationScreen
          petName="Pixel"
          petType="Kedi"
          hunger={hunger}
          happiness={happiness}
          combo={combo}
          onBack={() => setScreen('home')}
          onFeed={handleFeed}
          onPlay={() => setScreen('laser')}
        />
      ) : null}
      {screen === 'laser' ? (
        <LaserCatchGame
          onBack={() => setScreen('care')}
          onCatchSuccess={handleGamePlayed}
          onSwitchGame={() => setScreen('paw')}
          hunger={hunger}
          happiness={happiness}
        />
      ) : null}
      {screen === 'paw' ? (
        <PawReflexGame
          onBack={() => setScreen('care')}
          onSwitchGame={() => setScreen('laser')}
          onHitSuccess={handleGamePlayed}
          hunger={hunger}
          happiness={happiness}
        />
      ) : null}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#132F49',
  },
  centeredPage: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
    backgroundColor: '#132F49',
  },
  bgTop: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: '44%',
  },
  orb: {
    position: 'absolute',
    borderRadius: 999,
  },
  orbA: {
    width: 170,
    height: 170,
    top: -40,
    right: -40,
  },
  title: {
    color: '#F3F8FF',
    fontSize: 30,
    fontWeight: '800',
    textAlign: 'center',
  },
  subtitle: {
    color: '#D8E6F3',
    marginTop: 8,
    marginBottom: 22,
    fontSize: 14,
    fontWeight: '500',
    textAlign: 'center',
  },
  card: {
    width: '100%',
    borderRadius: 22,
    padding: 18,
    backgroundColor: '#1B4366',
    shadowColor: '#000',
    shadowOpacity: 0.27,
    shadowRadius: 16,
    shadowOffset: { width: 0, height: 10 },
    elevation: 8,
  },
  rowBetween: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  rowGap: {
    width: '100%',
    marginTop: 10,
    gap: 10,
  },
  stackGap: {
    marginTop: 12,
    gap: 10,
  },
  face: {
    color: '#FFFFFF',
    fontSize: 28,
    fontWeight: '800',
  },
  catIcon: {
    color: '#FFFFFF',
    fontSize: 36,
  },
  pill: {
    borderWidth: 1.4,
    borderRadius: 999,
    paddingVertical: 4,
    paddingHorizontal: 10,
    backgroundColor: '#FFFFFF10',
  },
  pillText: {
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 0.8,
  },
  petName: {
    marginTop: 12,
    color: '#FFFFFF',
    fontSize: 24,
    fontWeight: '800',
  },
  moodText: {
    marginTop: 6,
    color: '#D4E2EE',
    fontSize: 13,
    fontWeight: '500',
  },
  statsBox: {
    marginTop: 14,
    gap: 11,
  },
  statWrap: {
    width: '100%',
  },
  statLabel: {
    color: '#D9E6F1',
    fontSize: 13,
    fontWeight: '600',
  },
  statValue: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '800',
  },
  track: {
    width: '100%',
    height: 10,
    borderRadius: 999,
    backgroundColor: '#FFFFFF1F',
    overflow: 'hidden',
    marginTop: 6,
  },
  fill: {
    height: '100%',
    borderRadius: 999,
  },
  combo: {
    marginTop: 12,
    color: '#D9E6F1',
    fontSize: 12,
    fontWeight: '700',
  },
  btn: {
    width: '100%',
    paddingVertical: 12,
    borderRadius: 13,
    alignItems: 'center',
  },
  btnText: {
    color: '#0A1A2A',
    fontSize: 15,
    fontWeight: '800',
  },
  meta: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '700',
  },
  gameArea: {
    marginTop: 12,
    height: 310,
    borderRadius: 16,
    backgroundColor: '#0E263B',
    borderWidth: 1,
    borderColor: '#FFFFFF1F',
    overflow: 'hidden',
    justifyContent: 'center',
    alignItems: 'center',
  },
  catInGame: {
    color: '#D0E5F7',
    fontWeight: '700',
    lineHeight: 20,
  },
  catGameIcon: {
    fontSize: 52,
  },
  laser: {
    position: 'absolute',
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: '#FF2D55',
    borderWidth: 3,
    borderColor: '#FFD1DC',
    shadowColor: '#FF2D55',
    shadowOpacity: 0.75,
    shadowRadius: 12,
    elevation: 10,
  },
  reflexRow: {
    marginTop: 14,
    flexDirection: 'row',
    gap: 10,
  },
  reflexBox: {
    flex: 1,
    height: 100,
    borderRadius: 12,
    backgroundColor: '#244A69',
    alignItems: 'center',
    justifyContent: 'center',
  },
  reflexActive: {
    backgroundColor: '#9BDB4D',
  },
  reflexText: {
    color: '#0E1D2E',
    fontSize: 14,
    fontWeight: '800',
  },
  warningBox: {
    marginTop: 10,
    paddingVertical: 10,
    paddingHorizontal: 12,
    borderRadius: 10,
    backgroundColor: '#FF6B6B22',
    borderWidth: 1,
    borderColor: '#FF6B6B',
  },
  warningText: {
    color: '#FFD9D9',
    fontSize: 12,
    fontWeight: '700',
    textAlign: 'center',
  },
  grumpyBox: {
    marginTop: 10,
    paddingVertical: 9,
    paddingHorizontal: 11,
    borderRadius: 10,
    backgroundColor: '#F7B26722',
    borderWidth: 1,
    borderColor: '#F7B267',
  },
  grumpyTitle: {
    color: '#FFD89B',
    fontSize: 13,
    fontWeight: '800',
    textAlign: 'center',
  },
  grumpyText: {
    color: '#FFE7C0',
    fontSize: 11,
    fontWeight: '600',
    textAlign: 'center',
    marginTop: 4,
  },
  gameHud: {
    width: '100%',
    marginBottom: 12,
    padding: 12,
    borderRadius: 14,
    backgroundColor: '#0F2A41',
    borderWidth: 1,
    borderColor: '#FFFFFF1A',
  },
  hudTitle: {
    color: '#D8E6F3',
    fontSize: 12,
    fontWeight: '700',
    marginBottom: 8,
  },
});
