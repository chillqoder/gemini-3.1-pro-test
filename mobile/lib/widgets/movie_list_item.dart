import 'package:flutter/material.dart';
import '../models/movie.dart';
import '../screens/movie_details_screen.dart';

class MovieListItem extends StatelessWidget {
  final Movie movie;
  final VoidCallback? onRemove;

  const MovieListItem({Key? key, required this.movie, this.onRemove})
    : super(key: key);

  @override
  Widget build(BuildContext context) {
    return ListTile(
      leading: ClipRRect(
        borderRadius: BorderRadius.circular(8.0),
        child: Image.network(
          movie.poster,
          width: 50,
          height: 75,
          fit: BoxFit.cover,
          errorBuilder: (_, __, ___) => const ColoredBox(
            color: Colors.grey,
            child: SizedBox(width: 50, height: 75),
          ),
        ),
      ),
      title: Text(
        movie.title,
        style: const TextStyle(fontWeight: FontWeight.bold),
      ),
      subtitle: Text(
        '${movie.year} • ★ ${movie.rating}\n${movie.genres.join(', ')}',
      ),
      isThreeLine: true,
      trailing: onRemove != null
          ? IconButton(
              icon: const Icon(Icons.favorite, color: Colors.green),
              onPressed: onRemove,
            )
          : const Icon(Icons.chevron_right),
      onTap: () {
        Navigator.push(
          context,
          MaterialPageRoute(
            builder: (context) => MovieDetailsScreen(movie: movie),
          ),
        );
      },
    );
  }
}
