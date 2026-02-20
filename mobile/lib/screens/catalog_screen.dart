import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import '../providers/movie_providers.dart';
import '../widgets/movie_list_item.dart';

class CatalogScreen extends ConsumerWidget {
  const CatalogScreen({Key? key}) : super(key: key);

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final searchResults = ref.watch(searchResultsProvider);

    return Scaffold(
      appBar: AppBar(
        title: TextField(
          autofocus: true,
          style: const TextStyle(color: Colors.white),
          decoration: const InputDecoration(
            hintText: 'Поиск фильмов...',
            hintStyle: TextStyle(color: Colors.white54),
            border: InputBorder.none,
          ),
          onChanged: (value) {
            ref.read(searchQueryProvider.notifier).updateQuery(value);
          },
        ),
      ),
      body: searchResults.isEmpty
          ? const Center(child: Text('Ничего не найдено'))
          : ListView.builder(
              itemCount: searchResults.length,
              itemBuilder: (context, index) {
                return MovieListItem(movie: searchResults[index]);
              },
            ),
    );
  }
}
