import 'dart:convert';
import 'package:flutter/services.dart' show rootBundle;
import 'package:hive_flutter/hive_flutter.dart';
import '../models/movie.dart';

class MovieRepository {
  List<Movie> _allMovies = [];
  late Box _favoritesBox;

  Future<void> init() async {
    _favoritesBox = await Hive.openBox('favorites');
    await _loadFromAssets();
  }

  Future<void> _loadFromAssets() async {
    final String response = await rootBundle.loadString('assets/movies.json');
    final List<dynamic> data = json.decode(response);
    _allMovies = data.map((json) => Movie.fromJson(json)).toList();

    // Mark favorites loaded from Hive
    final favoriteIds = _favoritesBox.keys.cast<String>().toList();
    for (var movie in _allMovies) {
      if (favoriteIds.contains(movie.id)) {
        movie.isFavorite = true;
      }
    }
  }

  List<Movie> loadAll() {
    return _allMovies;
  }

  Movie? getById(String id) {
    try {
      return _allMovies.firstWhere((m) => m.id == id);
    } catch (_) {
      return null;
    }
  }

  List<Movie> getRandomStack({int count = 20}) {
    var movies = List<Movie>.from(_allMovies)..shuffle();
    return movies.take(count).toList();
  }

  List<Movie> getByMoods(List<String> moods) {
    if (moods.isEmpty) return _allMovies;
    var filtered = _allMovies.where((m) {
      return m.moods.any((mood) => moods.contains(mood));
    }).toList();
    filtered.shuffle();
    return filtered;
  }

  List<Movie> search(String query) {
    if (query.trim().isEmpty) return _allMovies;
    final lowerQ = query.toLowerCase();
    return _allMovies.where((m) {
      return m.title.toLowerCase().contains(lowerQ) ||
          (m.originalTitle?.toLowerCase().contains(lowerQ) ?? false) ||
          m.director.toLowerCase().contains(lowerQ) ||
          m.cast.any((c) => c.toLowerCase().contains(lowerQ)) ||
          m.tags.any((t) => t.toLowerCase().contains(lowerQ));
    }).toList();
  }

  Future<void> toggleFavorite(String id) async {
    final movie = getById(id);
    if (movie != null) {
      movie.isFavorite = !movie.isFavorite;
      if (movie.isFavorite) {
        await _favoritesBox.put(movie.id, true);
      } else {
        await _favoritesBox.delete(movie.id);
      }
    }
  }

  List<Movie> getFavorites() {
    return _allMovies.where((m) => m.isFavorite).toList();
  }
}
