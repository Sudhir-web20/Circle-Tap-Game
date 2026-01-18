import React, { useEffect, useState } from "react";
import { View, StyleSheet, Image, Pressable } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  withRepeat,
  withSequence,
  withTiming,
  Easing,
  FadeIn,
  FadeInUp,
} from "react-native-reanimated";
import * as Haptics from "expo-haptics";
import AsyncStorage from "@react-native-async-storage/async-storage";

import { ThemedText } from "@/components/ThemedText";
import { Spacing, Colors, GameColors } from "@/constants/theme";
import { RootStackParamList } from "@/navigation/RootStackNavigator";

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

export default function MenuScreen() {
  const insets = useSafeAreaInsets();
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const [highScore, setHighScore] = useState(0);
  
  const buttonScale = useSharedValue(1);
  const pulseScale = useSharedValue(1);
  const heroRotate = useSharedValue(0);

  useEffect(() => {
    loadHighScore();
    
    pulseScale.value = withRepeat(
      withSequence(
        withTiming(1.02, { duration: 1500, easing: Easing.inOut(Easing.ease) }),
        withTiming(1, { duration: 1500, easing: Easing.inOut(Easing.ease) })
      ),
      -1,
      true
    );

    heroRotate.value = withRepeat(
      withSequence(
        withTiming(3, { duration: 3000, easing: Easing.inOut(Easing.ease) }),
        withTiming(-3, { duration: 3000, easing: Easing.inOut(Easing.ease) })
      ),
      -1,
      true
    );
  }, []);

  const loadHighScore = async () => {
    try {
      const stored = await AsyncStorage.getItem("highScore");
      if (stored) {
        setHighScore(parseInt(stored, 10));
      }
    } catch (e) {
      console.log("Error loading high score");
    }
  };

  const handlePressIn = () => {
    buttonScale.value = withSpring(0.95, { damping: 15, stiffness: 300 });
  };

  const handlePressOut = () => {
    buttonScale.value = withSpring(1, { damping: 15, stiffness: 300 });
  };

  const handleStart = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    navigation.navigate("Game");
  };

  const buttonAnimatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: buttonScale.value }],
  }));

  const pulseAnimatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: pulseScale.value }],
  }));

  const heroAnimatedStyle = useAnimatedStyle(() => ({
    transform: [{ rotate: `${heroRotate.value}deg` }],
  }));

  return (
    <View style={[styles.container, { paddingTop: insets.top + Spacing.xl, paddingBottom: insets.bottom + Spacing.xl }]}>
      <View style={styles.content}>
        <Animated.View entering={FadeInUp.delay(100).duration(600)}>
          <Animated.View style={heroAnimatedStyle}>
            <Image
              source={require("../../assets/images/hero-circles.png")}
              style={styles.heroImage}
              resizeMode="contain"
            />
          </Animated.View>
        </Animated.View>

        <Animated.View entering={FadeInUp.delay(200).duration(600)} style={styles.titleContainer}>
          <ThemedText style={styles.title}>CIRCLE</ThemedText>
          <ThemedText style={[styles.title, styles.titleAccent]}>TAP</ThemedText>
        </Animated.View>

        <Animated.View entering={FadeInUp.delay(300).duration(600)}>
          <ThemedText style={styles.subtitle}>Match the color. Beat the clock.</ThemedText>
        </Animated.View>
      </View>

      <View style={styles.bottomSection}>
        {highScore > 0 ? (
          <Animated.View entering={FadeIn.delay(400).duration(600)}>
            <ThemedText style={styles.highScoreLabel}>BEST SCORE</ThemedText>
            <ThemedText style={styles.highScoreValue}>{highScore}</ThemedText>
          </Animated.View>
        ) : null}

        <Animated.View entering={FadeInUp.delay(500).duration(600)} style={pulseAnimatedStyle}>
          <AnimatedPressable
            onPress={handleStart}
            onPressIn={handlePressIn}
            onPressOut={handlePressOut}
            style={[styles.button, buttonAnimatedStyle]}
            testID="button-start"
          >
            <ThemedText style={styles.buttonText}>TAP TO START</ThemedText>
          </AnimatedPressable>
        </Animated.View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.dark.backgroundRoot,
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: Spacing.xl,
  },
  content: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  heroImage: {
    width: 200,
    height: 200,
    marginBottom: Spacing["3xl"],
  },
  titleContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: Spacing.md,
  },
  title: {
    fontSize: 48,
    fontFamily: "Montserrat_700Bold",
    color: Colors.dark.text,
    letterSpacing: 4,
  },
  titleAccent: {
    color: GameColors.electricCyan,
    marginLeft: Spacing.md,
  },
  subtitle: {
    fontSize: 16,
    fontFamily: "Montserrat_500Medium",
    color: Colors.dark.textSecondary,
    textAlign: "center",
  },
  bottomSection: {
    width: "100%",
    alignItems: "center",
    gap: Spacing["2xl"],
  },
  highScoreLabel: {
    fontSize: 12,
    fontFamily: "Montserrat_600SemiBold",
    color: Colors.dark.textSecondary,
    letterSpacing: 2,
    textAlign: "center",
    marginBottom: Spacing.xs,
  },
  highScoreValue: {
    fontSize: 32,
    fontFamily: "Montserrat_700Bold",
    color: GameColors.electricCyan,
    textAlign: "center",
  },
  button: {
    backgroundColor: GameColors.electricCyan,
    paddingVertical: Spacing.lg,
    paddingHorizontal: Spacing["4xl"],
    borderRadius: 50,
    shadowColor: GameColors.electricCyan,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 8,
  },
  buttonText: {
    fontSize: 18,
    fontFamily: "Montserrat_700Bold",
    color: Colors.dark.backgroundRoot,
    letterSpacing: 2,
  },
});
