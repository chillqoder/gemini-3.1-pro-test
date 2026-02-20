import 'package:flutter_riverpod/flutter_riverpod.dart';
import '../models/movie.dart';
import '../repositories/movie_repository.dart';

final movieRepositoryProvider = Provider<MovieRepository>((ref) {
  throw UnimplementedError('movieRepositoryProvider needs to be overridden');
});

final favoritesProvider = NotifierProvider<FavoritesNotifier, List<Movie>>(() {
  return FavoritesNotifier();
});

class FavoritesNotifier extends Notifier<List<Movie>> {
  @override
  List<Movie> build() {
    return ref.watch(movieRepositoryProvider).getFavorites();
  }

  void toggleFavorite(String id) async {
    final repo = ref.read(movieRepositoryProvider);
    await repo.toggleFavorite(id);
    state = repo.getFavorites();
  }
}

final swipeStackProvider = NotifierProvider<SwipeStackNotifier, List<Movie>>(
  () {
    return SwipeStackNotifier();
  },
);

class SwipeStackNotifier extends Notifier<List<Movie>> {
  @override
  List<Movie> build() {
    return ref.watch(movieRepositoryProvider).getRandomStack(count: 20);
  }

  void reloadStack() {
    state = ref.read(movieRepositoryProvider).getRandomStack(count: 20);
  }
}

final moodFilterProvider = NotifierProvider<MoodFilterNotifier, List<String>>(
  () {
    return MoodFilterNotifier();
  },
);

class MoodFilterNotifier extends Notifier<List<String>> {
  @override
  List<String> build() => [];

  void toggleMood(String mood) {
    if (state.contains(mood)) {
      state = state.where((m) => m != mood).toList();
    } else {
      state = [...state, mood];
    }
  }

  void clear() {
    state = [];
  }
}

final filteredByMoodProvider = Provider<Movie?>((ref) {
  final repo = ref.watch(movieRepositoryProvider);
  final moods = ref.watch(moodFilterProvider);
  if (moods.isEmpty) return null;
  final movies = repo.getByMoods(moods);
  if (movies.isEmpty) return null;
  return movies.first;
});

final searchQueryProvider = NotifierProvider<SearchQueryNotifier, String>(() {
  return SearchQueryNotifier();
});

class SearchQueryNotifier extends Notifier<String> {
  @override
  String build() => '';

  void updateQuery(String value) {
    state = value;
  }
}

final searchResultsProvider = Provider<List<Movie>>((ref) {
  final repo = ref.watch(movieRepositoryProvider);
  final query = ref.watch(searchQueryProvider);
  return repo.search(query);
});
