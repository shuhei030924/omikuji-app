import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, TouchableOpacity, Animated } from 'react-native';
import { useState, useRef } from 'react';
import * as Haptics from 'expo-haptics';

// おみくじの結果データ
const omikujiResults = [
  { rank: '大吉', emoji: '🌟', color: '#FFD700', message: '最高の運勢！何をやってもうまくいく！' },
  { rank: '中吉', emoji: '✨', color: '#FFA500', message: '良い運勢！積極的に行動しよう！' },
  { rank: '小吉', emoji: '🍀', color: '#90EE90', message: 'まずまずの運勢！コツコツ頑張ろう！' },
  { rank: '吉', emoji: '😊', color: '#87CEEB', message: '普通の運勢！平穏な一日を過ごせる！' },
  { rank: '末吉', emoji: '🌱', color: '#DDA0DD', message: 'これから良くなる！希望を持って！' },
  { rank: '凶', emoji: '💦', color: '#B0C4DE', message: '注意が必要！慎重に行動しよう！' },
];

export default function App() {
  const [result, setResult] = useState(null);
  const [isShaking, setIsShaking] = useState(false);
  const shakeAnimation = useRef(new Animated.Value(0)).current;

  // おみくじを引く関数
  const drawOmikuji = async () => {
    if (isShaking) return;
    
    setIsShaking(true);
    setResult(null);
    
    // 振動フィードバック
    await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    
    // シェイクアニメーション
    Animated.sequence([
      ...Array(6).fill(null).map((_, i) => 
        Animated.timing(shakeAnimation, {
          toValue: i % 2 === 0 ? 10 : -10,
          duration: 80,
          useNativeDriver: true,
        })
      ),
      Animated.timing(shakeAnimation, {
        toValue: 0,
        duration: 80,
        useNativeDriver: true,
      }),
    ]).start();

    // 1秒後に結果を表示
    setTimeout(async () => {
      const randomIndex = Math.floor(Math.random() * omikujiResults.length);
      setResult(omikujiResults[randomIndex]);
      setIsShaking(false);
      
      // 結果表示時の振動
      await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    }, 800);
  };

  return (
    <View style={styles.container}>
      <StatusBar style="light" />
      
      {/* タイトル */}
      <Text style={styles.title}>🎍 おみくじ 🎍</Text>
      <Text style={styles.subtitle}>今日の運勢を占おう！</Text>
      
      {/* おみくじ箱 */}
      <Animated.View 
        style={[
          styles.omikujiBox,
          { transform: [{ translateX: shakeAnimation }] }
        ]}
      >
        <Text style={styles.boxEmoji}>📦</Text>
        <Text style={styles.boxText}>おみくじ</Text>
      </Animated.View>
      
      {/* 引くボタン */}
      <TouchableOpacity 
        style={[styles.button, isShaking && styles.buttonDisabled]} 
        onPress={drawOmikuji}
        activeOpacity={0.7}
      >
        <Text style={styles.buttonText}>
          {isShaking ? '占い中...' : 'おみくじを引く'}
        </Text>
      </TouchableOpacity>
      
      {/* 結果表示 */}
      {result && (
        <View style={[styles.resultCard, { borderColor: result.color }]}>
          <Text style={styles.resultEmoji}>{result.emoji}</Text>
          <Text style={[styles.resultRank, { color: result.color }]}>
            {result.rank}
          </Text>
          <Text style={styles.resultMessage}>{result.message}</Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1a1a2e',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  title: {
    fontSize: 36,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#aaa',
    marginBottom: 40,
  },
  omikujiBox: {
    alignItems: 'center',
    marginBottom: 30,
  },
  boxEmoji: {
    fontSize: 100,
  },
  boxText: {
    fontSize: 18,
    color: '#fff',
    marginTop: 10,
  },
  button: {
    backgroundColor: '#e94560',
    paddingHorizontal: 50,
    paddingVertical: 18,
    borderRadius: 30,
    marginBottom: 40,
    shadowColor: '#e94560',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.5,
    shadowRadius: 10,
  },
  buttonDisabled: {
    backgroundColor: '#666',
    shadowOpacity: 0,
  },
  buttonText: {
    color: '#fff',
    fontSize: 20,
    fontWeight: 'bold',
  },
  resultCard: {
    backgroundColor: '#16213e',
    borderRadius: 20,
    padding: 30,
    alignItems: 'center',
    borderWidth: 3,
    width: '100%',
    maxWidth: 300,
  },
  resultEmoji: {
    fontSize: 60,
    marginBottom: 10,
  },
  resultRank: {
    fontSize: 48,
    fontWeight: 'bold',
    marginBottom: 15,
  },
  resultMessage: {
    fontSize: 16,
    color: '#ccc',
    textAlign: 'center',
    lineHeight: 24,
  },
});
