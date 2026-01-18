import React, { useEffect } from "react";
import { View, StyleSheet, Image, Pressable } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useNavigation, useRoute, RouteProp } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  withSequence,
  withDelay,
  withTiming,
  FadeIn,
  FadeInUp,
  ZoomIn,
} from "react-native-reanimated";
import * as Haptics from "expo-haptics";

import { ThemedText } from "@/components/ThemedText";
import { Spacing, Colors, GameColors } from "@/constants/theme";
import { RootStackParamList } from "@/navigation/RootStackNavigator";

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

export default function GameOverScreen() {
  const insets = useSafeAreaInsets();
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const route = useRoute<RouteProp<RootStackParamList, "GameOver">>();
  const { score, isNewHighScore } = route.params;
  
  const playAgainScale = useSharedValue(1);
  const homeScale = useSharedValue(1);
  const celebrateScale = useSharedValue(1);

  useEffect(() => {
    if (isNewHighScore) {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      celebrateScale.value = withSequence(
        withDelay(500, withSpring(1.2, { damping: 5, stiffness: 200 })),
        withSpring(1, { damping: 8, stiffness: 150 })
      );
    }
  }, [isNewHighScore]);

  const handlePlayAgain = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    navigation.replace("Game");
  };

  const handleHome = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    navigation.replace("Menu");
  };

  const playAgainAnimatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: playAgainScale.value }],
  }));

  const homeAnimatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: homeScale.value }],
  }));

  const celebrateAnimatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: celebrateScale.value }],
  }));

  return (
    <View style={[styles.container, { paddingTop: insets.top + Spacing.xl, paddingBottom: insets.bottom + Spacing.xl }]}>
      <View style={styles.content}>
        <Animated.View entering={FadeInUp.delay(100).duration(500)}>
          <ThemedText style={styles.gameOverText}>GAME OVER</ThemedText>
        </Animated.View>

        <Animated.View 
          entering={ZoomIn.delay(300).duration(500)} 
          style={[styles.scoreSection, celebrateAnimatedStyle]}
        >
          <ThemedText style={styles.scoreLabel}>YOUR SCORE</ThemedText>
          <ThemedText style={[styles.scoreValue, isNewHighScore && styles.scoreHighlight]}>
            {score}
          </ThemedText>
          {isNewHighScore ? (
            <Animated.View entering={FadeIn.delay(600).duration(400)}>
              <ThemedText style={styles.newHighScore}>NEW HIGH SCORE!</ThemedText>
            </Animated.View>
          ) : null}
        </Animated.View>

        {score === 0 ? (
          <Animated.View entering={FadeIn.delay(500).duration(500)} style={styles.encourageSection}>
            <Image
              source={require("../../assets/images/empty-first-loss.png")}
              style={styles.encourageImage}
              resizeMode="contain"
            />
            <ThemedText style={styles.encourageText}>
              Don't give up! Tap the matching color before time runs out.
            </ThemedText>
          </Animated.View>
        ) : null}
      </View>

      <View style={styles.buttonSection}>
        <Animated.View entering={FadeInUp.delay(700).duration(500)}>
          <AnimatedPressable
            onPress={handlePlayAgain}
            onPressIn={() => { playAgainScale.value = withSpring(0.95); }}
            onPressOut={() => { playAgainScale.value = withSpring(1); }}
            style={[styles.playAgainButton, playAgainAnimatedStyle]}
            testID="button-play-again"
          >
            <ThemedText style={styles.playAgainText}>PLAY AGAIN</ThemedText>
          </AnimatedPressable>
        </Animated.View>

        <Animated.View entering={FadeInUp.delay(800).duration(500)}>
          <AnimatedPressable
            onPress={handleHome}
            onPressIn={() => { homeScale.value = withSpring(0.95); }}
            onPressOut={() => { homeScale.value = withSpring(1); }}
            style={[styles.homeButton, homeAnimatedStyle]}
            testID="button-home"
          >
            <ThemedText style={styles.homeText}>HOME</ThemedText>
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
    width: "100%",
  },
  gameOverText: {
    fontSize: 36,
    fontFamily: "Montserrat_700Bold",
    color: Colors.dark.text,
    letterSpacing: 4,
    marginBottom: Spacing["4xl"],
  },
  scoreSection: {
    alignItems: "center",
    marginBottom: Spacing["3xl"],
  },
  scoreLabel: {
    fontSize: 14,
    fontFamily: "Montserrat_600SemiBold",
    color: Colors.dark.textSecondary,
    letterSpacing: 2,
    marginBottom: Spacing.sm,
  },
  scoreValue: {
    fontSize: 72,
    fontFamily: "Montserrat_700Bold",
    color: Colors.dark.text,
  },
  scoreHighlight: {
    color: GameColors.electricCyan,
  },
  newHighScore: {
    fontSize: 16,
    fontFamily: "Montserrat_700Bold",
    color: Colors.dark.success,
    letterSpacing: 2,
    marginTop: Spacing.md,
  },
  encourageSection: {
    alignItems: "center",
    paddingHorizontal: Spacing.xl,
  },
  encourageImage: {
    width: 120,
    height: 120,
    marginBottom: Spacing.lg,
  },
  encourageText: {
    fontSize: 16,
    fontFamily: "Montserrat_500Medium",
    color: Colors.dark.textSecondary,
    textAlign: "center",
    lineHeight: 24,
  },
  buttonSection: {
    width: "100%",
    alignItems: "center",
    gap: Spacing.lg,
  },
  playAgainButton: {
    backgroundColor: GameColors.electricCyan,
    paddingVertical: Spacing.lg,
    paddingHorizontal: Spacing["5xl"],
    borderRadius: 50,
    shadowColor: GameColors.electricCyan,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 8,
  },
  playAgainText: {
    fontSize: 18,
    fontFamily: "Montserrat_700Bold",
    color: Colors.dark.backgroundRoot,
    letterSpacing: 2,
  },
  homeButton: {
    paddingVertical: Spacing.md,
    paddingHorizontal: Spacing["3xl"],
  },
  homeText: {
    fontSize: 16,
    fontFamily: "Montserrat_600SemiBold",
    color: Colors.dark.textSecondary,
    letterSpacing: 2,
  },
});
