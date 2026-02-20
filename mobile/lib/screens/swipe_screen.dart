import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:swipe_cards/swipe_cards.dart';
import '../providers/movie_providers.dart';
import '../models/movie.dart';
import '../widgets/movie_card.dart';
import 'movie_details_screen.dart';

class SwipeScreen extends ConsumerStatefulWidget {
  const SwipeScreen({Key? key}) : super(key: key);

  @override
  ConsumerState<SwipeScreen> createState() => _SwipeScreenState();
}

class _SwipeScreenState extends ConsumerState<SwipeScreen> {
  MatchEngine? _matchEngine;
  List<SwipeItem> _swipeItems = [];

  @override
  void initState() {
    super.initState();
    _initSwipeItems();
  }

  void _initSwipeItems() {
    final stack = ref.read(swipeStackProvider);
    _swipeItems = stack.map((movie) {
      return SwipeItem(
        content: movie,
        likeAction: () {
          ref.read(favoritesProvider.notifier).toggleFavorite(movie.id);
          ScaffoldMessenger.of(context).showSnackBar(
            SnackBar(content: Text('Добавлено в избранное: ${movie.title}')),
          );
        },
        nopeAction: () {
          // just skipped
        },
      );
    }).toList();

    _matchEngine = MatchEngine(swipeItems: _swipeItems);
  }

  @override
  Widget build(BuildContext context) {
    ref.listen<List<Movie>>(swipeStackProvider, (previous, next) {
      if (previous != next) {
        setState(() {
          _initSwipeItems();
        });
      }
    });

    if (_swipeItems.isEmpty) {
      return Center(
        child: ElevatedButton(
          onPressed: () {
            ref.read(swipeStackProvider.notifier).reloadStack();
          },
          child: const Text('Загрузить ещё'),
        ),
      );
    }

    return Column(
      children: [
        Expanded(
          child: Padding(
            padding: const EdgeInsets.all(16.0),
            child: SwipeCards(
              matchEngine: _matchEngine!,
              itemBuilder: (BuildContext context, int index) {
                return GestureDetector(
                  onTap: () {
                    final movie = _swipeItems[index].content as Movie;
                    Navigator.push(
                      context,
                      MaterialPageRoute(
                        builder: (context) => MovieDetailsScreen(movie: movie),
                      ),
                    );
                  },
                  child: MovieCard(movie: _swipeItems[index].content as Movie),
                );
              },
              onStackFinished: () {
                setState(() {
                  _swipeItems.clear();
                });
              },
              itemChanged: (SwipeItem item, int index) {},
              upSwipeAllowed: false,
              fillSpace: true,
            ),
          ),
        ),
        Padding(
          padding: const EdgeInsets.symmetric(vertical: 20),
          child: Row(
            mainAxisAlignment: MainAxisAlignment.spaceEvenly,
            children: [
              FloatingActionButton(
                heroTag: 'undo',
                onPressed: () {
                  // TODO: implement undo logic with MatchEngine if possible
                  // swipe_cards doesn't natively support easy undo history
                  ScaffoldMessenger.of(context).showSnackBar(
                    const SnackBar(content: Text('Отмена не поддерживается')),
                  );
                },
                backgroundColor: Colors.white10,
                child: const Icon(Icons.undo, color: Colors.white),
              ),
              FloatingActionButton(
                heroTag: 'skip',
                onPressed: () {
                  _matchEngine?.currentItem?.nope();
                },
                backgroundColor: Theme.of(context).colorScheme.error,
                child: const Icon(Icons.close, color: Colors.white),
              ),
              FloatingActionButton(
                heroTag: 'like',
                onPressed: () {
                  _matchEngine?.currentItem?.like();
                },
                backgroundColor: Theme.of(context).primaryColor,
                child: const Icon(Icons.favorite, color: Colors.white),
              ),
            ],
          ),
        ),
      ],
    );
  }
}
