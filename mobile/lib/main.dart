import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:hive_flutter/hive_flutter.dart';
import 'repositories/movie_repository.dart';
import 'providers/movie_providers.dart';
import 'theme.dart';
import 'screens/home_screen.dart';

void main() async {
  WidgetsFlutterBinding.ensureInitialized();

  await Hive.initFlutter();

  final repository = MovieRepository();
  await repository.init();

  runApp(
    ProviderScope(
      overrides: [movieRepositoryProvider.overrideWithValue(repository)],
      child: const MovieSwipeApp(),
    ),
  );
}

class MovieSwipeApp extends StatelessWidget {
  const MovieSwipeApp({Key? key}) : super(key: key);

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      debugShowCheckedModeBanner: false,
      title: 'MovieSwipe',
      theme: AppTheme.darkTheme,
      home: const HomeScreen(),
    );
  }
}
