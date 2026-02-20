import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import '../providers/movie_providers.dart';
import '../widgets/movie_list_item.dart';

class FavoritesScreen extends ConsumerWidget {
  const FavoritesScreen({Key? key}) : super(key: key);

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final favorites = ref.watch(favoritesProvider);

    if (favorites.isEmpty) {
      return const Center(child: Text('Нет избранных фильмов.'));
    }

    return ListView.builder(
      itemCount: favorites.length,
      itemBuilder: (context, index) {
        final movie = favorites[index];
        return MovieListItem(
          movie: movie,
          onRemove: () {
            ref.read(favoritesProvider.notifier).toggleFavorite(movie.id);
            ScaffoldMessenger.of(
              context,
            ).showSnackBar(SnackBar(content: Text('Удалено: ${movie.title}')));
          },
        );
      },
    );
  }
}
