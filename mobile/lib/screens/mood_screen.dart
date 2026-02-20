import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import '../providers/movie_providers.dart';
import 'movie_details_screen.dart';

class MoodScreen extends ConsumerWidget {
  const MoodScreen({Key? key}) : super(key: key);

  final List<MoodOption> allMoods = const [
    MoodOption("romantic", "Романтичное"),
    MoodOption("funny", "Смешное"),
    MoodOption("exciting", "Захватывающее"),
    MoodOption("thrilling", "Адреналиновое"),
    MoodOption("tense", "Напряженное"),
    MoodOption("dark", "Мрачное"),
    MoodOption("intense", "Интенсивное"),
    MoodOption("thought-provoking", "Заставляющее задуматься"),
    MoodOption("inspiring", "Вдохновляющее"),
    MoodOption("epic", "Эпичное"),
    MoodOption("mysterious", "Таинственное"),
    MoodOption("mind-bending", "Головоломное"),
    MoodOption("visual", "Визуально впечатляющее"),
    MoodOption("emotional", "Эмоциональное"),
    MoodOption("scary", "Страшное"),
    MoodOption("disturbing", "Шокирующее"),
    MoodOption("unsettling", "Тревожное"),
    MoodOption("heartwarming", "Душевное"),
    MoodOption("adventurous", "Приключенческое"),
    MoodOption("nostalgic", "Ностальгическое"),
    MoodOption("fun", "Веселое"),
    MoodOption("magical", "Волшебное"),
    MoodOption("irreverent", "Дерзкое"),
    MoodOption("stylish", "Стильное"),
    MoodOption("satirical", "Сатирическое"),
    MoodOption("reflective", "Задумчивое"),
    MoodOption("contemplative", "Созерцательное"),
    MoodOption("psychological", "Психологическое"),
    MoodOption("powerful", "Мощное"),
    MoodOption("wonderful", "Чудесное"),
  ];

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final selectedMoods = ref.watch(moodFilterProvider);
    final selectedMovie = ref.watch(filteredByMoodProvider);

    return Column(
      children: [
        const Padding(
          padding: EdgeInsets.all(16.0),
          child: Text(
            'Какое у вас сейчас настроение?',
            style: TextStyle(fontSize: 20, fontWeight: FontWeight.bold),
          ),
        ),
        Expanded(
          child: SingleChildScrollView(
            padding: const EdgeInsets.symmetric(horizontal: 16),
            child: Wrap(
              spacing: 8,
              runSpacing: 8,
              children: allMoods.map((mood) {
                final isSelected = selectedMoods.contains(mood.id);
                final unselectedTextColor = Theme.of(
                  context,
                ).colorScheme.onSurface;
                final selectedTextColor = Theme.of(
                  context,
                ).colorScheme.onPrimary;
                final chipBackground = Theme.of(context).colorScheme.surface;
                final chipSelected = Theme.of(context).colorScheme.primary;
                return FilterChip(
                  label: Text(
                    mood.label,
                    style: TextStyle(
                      color: isSelected
                          ? selectedTextColor
                          : unselectedTextColor,
                      fontWeight: FontWeight.w600,
                    ),
                  ),
                  selected: isSelected,
                  onSelected: (_) {
                    ref.read(moodFilterProvider.notifier).toggleMood(mood.id);
                  },
                  backgroundColor: chipBackground,
                  selectedColor: chipSelected,
                  checkmarkColor: Colors.white,
                );
              }).toList(),
            ),
          ),
        ),
        if (selectedMoods.isNotEmpty)
          Padding(
            padding: const EdgeInsets.all(20.0),
            child: ElevatedButton(
              style: ElevatedButton.styleFrom(
                minimumSize: const Size(double.infinity, 50),
                backgroundColor: Theme.of(context).primaryColor,
                foregroundColor: Colors.white,
              ),
              onPressed: () {
                if (selectedMovie != null) {
                  Navigator.push(
                    context,
                    MaterialPageRoute(
                      builder: (context) =>
                          MovieDetailsScreen(movie: selectedMovie),
                    ),
                  );
                } else {
                  ScaffoldMessenger.of(context).showSnackBar(
                    const SnackBar(
                      content: Text('По вашему настроению фильмы не найдены!'),
                    ),
                  );
                }
              },
              child: const Text('Подобрать фильм'),
            ),
          ),
      ],
    );
  }
}

class MoodOption {
  final String id;
  final String label;

  const MoodOption(this.id, this.label);
}
