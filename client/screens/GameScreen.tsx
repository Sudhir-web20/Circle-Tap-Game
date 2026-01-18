import React, { useEffect, useState, useCallback, useRef } from "react";
import { View, StyleSheet, Dimensions, Pressable } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  withTiming,
  withSequence,
  withRepeat,
  runOnJS,
  Easing,
  FadeIn,
  ZoomIn,
} from "react-native-reanimated";
import * as Haptics from "expo-haptics";
import AsyncStorage from "@react-native-async-storage/async-storage";

import { ThemedText } from "@/components/ThemedText";
import { Spacing, Colors, GameColors, CIRCLE_COLORS } from "@/constants/theme";
import { RootStackParamList } from "@/navigation/RootStackNavigator";

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get("window");
const GAME_TIME = 3000;
const CIRCLE_MIN_SIZE = 60;
const CIRCLE_MAX_SIZE = 100;
const NUM_CIRCLES = 6;

interface Circle {
  id: number;
  x: number;
  y: number;
  size: number;
  color: string;
}

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

function GameCircle({ 
  circle, 
  onTap, 
  index 
}: { 
  circle: Circle; 
  onTap: (color: string) => void;
  index: number;
}) {
  const scale = useSharedValue(0.8);
  const pulseScale = useSharedValue(1);

  useEffect(() => {
    scale.value = withSpring(1, { damping: 12, stiffness: 200 });
    
    pulseScale.value = withRepeat(
      withSequence(
        withTiming(1.05, { duration: 800 + index * 100, easing: Easing.inOut(Easing.ease) }),
        withTiming(1, { duration: 800 + index * 100, easing: Easing.inOut(Easing.ease) })
      ),
      -1,
      true
    );
  }, []);

  const handlePressIn = () => {
    scale.value = withSpring(0.9, { damping: 15, stiffness: 400 });
  };

  const handlePressOut = () => {
    scale.value = withSpring(1, { damping: 15, stiffness: 400 });
  };

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [
      { scale: scale.value * pulseScale.value },
    ],
  }));

  return (
    <AnimatedPressable
      onPress={() => onTap(circle.color)}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      style={[
        styles.circle,
        {
          left: circle.x,
          top: circle.y,
          width: circle.size,
          height: circle.size,
          borderRadius: circle.size / 2,
          backgroundColor: circle.color,
        },
        animatedStyle,
      ]}
      testID={`circle-${circle.id}`}
    />
  );
}

export default function GameScreen() {
  const insets = useSafeAreaInsets();
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(GAME_TIME);
  const [circles, setCircles] = useState<Circle[]>([]);
  const [targetColor, setTargetColor] = useState(CIRCLE_COLORS[0]);
  const [roundKey, setRoundKey] = useState(0);
  
  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const gameOverRef = useRef(false);
  
  const timerPulse = useSharedValue(1);
  const scoreScale = useSharedValue(1);
  const shakeX = useSharedValue(0);

  const generateCircles = useCallback(() => {
    const newCircles: Circle[] = [];
    const padding = 40;
    const canvasTop = insets.top + 80;
    const canvasBottom = SCREEN_HEIGHT - insets.bottom - 150;
    const canvasHeight = canvasBottom - canvasTop;
    
    const newTargetColor = CIRCLE_COLORS[Math.floor(Math.random() * CIRCLE_COLORS.length)];
    setTargetColor(newTargetColor);
    
    let hasTarget = false;
    
    for (let i = 0; i < NUM_CIRCLES; i++) {
      const size = CIRCLE_MIN_SIZE + Math.random() * (CIRCLE_MAX_SIZE - CIRCLE_MIN_SIZE);
      let x: number, y: number;
      let attempts = 0;
      
      do {
        x = padding + Math.random() * (SCREEN_WIDTH - size - padding * 2);
        y = canvasTop + Math.random() * (canvasHeight - size);
        attempts++;
      } while (
        attempts < 50 &&
        newCircles.some(c => {
          const dist = Math.sqrt(Math.pow(c.x - x, 2) + Math.pow(c.y - y, 2));
          return dist < (c.size + size) / 2 + 20;
        })
      );
      
      let color: string;
      if (i === NUM_CIRCLES - 1 && !hasTarget) {
        color = newTargetColor;
      } else if (Math.random() < 0.25) {
        color = newTargetColor;
        hasTarget = true;
      } else {
        const otherColors = CIRCLE_COLORS.filter(c => c !== newTargetColor);
        color = otherColors[Math.floor(Math.random() * otherColors.length)];
      }
      
      newCircles.push({ id: i, x, y, size, color });
    }
    
    setCircles(newCircles);
    setRoundKey(prev => prev + 1);
  }, [insets]);

  const startTimer = useCallback(() => {
    setTimeLeft(GAME_TIME);
    
    if (timerRef.current) {
      clearInterval(timerRef.current);
    }
    
    const startTime = Date.now();
    timerRef.current = setInterval(() => {
      const elapsed = Date.now() - startTime;
      const remaining = Math.max(0, GAME_TIME - elapsed);
      setTimeLeft(remaining);
      
      if (remaining <= 1000 && remaining > 0) {
        timerPulse.value = withSequence(
          withTiming(1.1, { duration: 100 }),
          withTiming(1, { duration: 100 })
        );
      }
      
      if (remaining <= 0 && !gameOverRef.current) {
        gameOverRef.current = true;
        if (timerRef.current) {
          clearInterval(timerRef.current);
        }
        handleGameOver();
      }
    }, 50);
  }, []);

  const handleGameOver = useCallback(async () => {
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
    
    let isNewHighScore = false;
    try {
      const stored = await AsyncStorage.getItem("highScore");
      const currentHigh = stored ? parseInt(stored, 10) : 0;
      if (score > currentHigh) {
        await AsyncStorage.setItem("highScore", score.toString());
        isNewHighScore = true;
      }
    } catch (e) {
      console.log("Error saving high score");
    }
    
    navigation.replace("GameOver", { score, isNewHighScore });
  }, [score, navigation]);

  const handleCircleTap = useCallback((color: string) => {
    if (gameOverRef.current) return;
    
    if (color === targetColor) {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
      setScore(prev => prev + 1);
      scoreScale.value = withSequence(
        withSpring(1.3, { damping: 8, stiffness: 400 }),
        withSpring(1, { damping: 10, stiffness: 300 })
      );
      
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
      generateCircles();
      startTimer();
    } else {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
      shakeX.value = withSequence(
        withTiming(-10, { duration: 50 }),
        withTiming(10, { duration: 50 }),
        withTiming(-10, { duration: 50 }),
        withTiming(0, { duration: 50 })
      );
    }
  }, [targetColor, generateCircles, startTimer]);

  useEffect(() => {
    gameOverRef.current = false;
    generateCircles();
    startTimer();
    
    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
    };
  }, []);

  const timerAnimatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: timerPulse.value }],
  }));

  const scoreAnimatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scoreScale.value }],
  }));

  const canvasAnimatedStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: shakeX.value }],
  }));

  const timeSeconds = (timeLeft / 1000).toFixed(1);
  const isLowTime = timeLeft <= 1000;

  return (
    <View style={[styles.container, { paddingTop: insets.top, paddingBottom: insets.bottom }]}>
      <View style={styles.header}>
        <Animated.View style={[styles.scoreContainer, scoreAnimatedStyle]}>
          <ThemedText style={styles.scoreLabel}>SCORE</ThemedText>
          <ThemedText style={styles.scoreValue}>{score}</ThemedText>
        </Animated.View>
        
        <Animated.View style={[styles.timerContainer, timerAnimatedStyle]}>
          <ThemedText style={[styles.timerValue, isLowTime && styles.timerDanger]}>
            {timeSeconds}s
          </ThemedText>
        </Animated.View>
      </View>

      <Animated.View style={[styles.gameCanvas, canvasAnimatedStyle]} key={roundKey}>
        {circles.map((circle, index) => (
          <GameCircle
            key={`${roundKey}-${circle.id}`}
            circle={circle}
            onTap={handleCircleTap}
            index={index}
          />
        ))}
      </Animated.View>

      <Animated.View 
        entering={FadeIn.duration(300)} 
        style={styles.targetContainer}
      >
        <ThemedText style={styles.targetLabel}>TAP THIS COLOR</ThemedText>
        <View style={[styles.targetSwatch, { backgroundColor: targetColor }]} />
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.dark.backgroundRoot,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    paddingHorizontal: Spacing.xl,
    paddingTop: Spacing.md,
    zIndex: 10,
  },
  scoreContainer: {
    alignItems: "flex-start",
  },
  scoreLabel: {
    fontSize: 12,
    fontFamily: "Montserrat_600SemiBold",
    color: Colors.dark.textSecondary,
    letterSpacing: 2,
  },
  scoreValue: {
    fontSize: 36,
    fontFamily: "Montserrat_700Bold",
    color: Colors.dark.text,
  },
  timerContainer: {
    alignItems: "flex-end",
  },
  timerValue: {
    fontSize: 42,
    fontFamily: "Montserrat_700Bold",
    color: Colors.dark.text,
    fontVariant: ["tabular-nums"],
  },
  timerDanger: {
    color: Colors.dark.danger,
  },
  gameCanvas: {
    flex: 1,
    position: "relative",
  },
  circle: {
    position: "absolute",
  },
  targetContainer: {
    alignItems: "center",
    paddingBottom: Spacing.xl,
    gap: Spacing.md,
  },
  targetLabel: {
    fontSize: 14,
    fontFamily: "Montserrat_600SemiBold",
    color: Colors.dark.textSecondary,
    letterSpacing: 2,
  },
  targetSwatch: {
    width: 60,
    height: 60,
    borderRadius: 30,
  },
});
