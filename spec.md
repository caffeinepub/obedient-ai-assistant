# Specification

## Summary
**Goal:** Expand the AI assistant's rule-based knowledge base to include comprehensive Android/Mobile development topics, Kotlin, Java, and Android Studio.

**Planned changes:**
- Add Android App Development patterns to the local AI response generator in `useConversation.ts`, covering Activities, Fragments, Intents, Layouts (XML & Jetpack Compose), RecyclerView, ViewModel, LiveData, Room database, Retrofit, Gradle, Android SDK/NDK, AVD emulator, and debugging
- Add Kotlin-specific responses covering data classes, coroutines, extension functions, lambdas, and null safety
- Add Java/OOP responses in the context of Android development
- Add Android Studio feature responses with step-by-step guidance
- Preserve all existing pattern-matching categories (greetings, math, code requests, etc.) and maintain existing neon/futuristic response formatting

**User-visible outcome:** Users can ask the AI assistant questions about Android development, Kotlin, Java, and Android Studio and receive detailed, accurate, formatted responses with code examples.
