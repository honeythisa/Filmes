import { useEffect, useState } from 'react';
import { StyleSheet, Text } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import MovieList from '@/components/MovieList';

export default function Home() {
  const [movies, setMovies] = useState([]);

  useEffect(() => {
    async function getMovies() {
      let api_key = process.env.EXPO_PUBLIC_TMDB_API;
      let endpoint = "https://api.themoviedb.org/3/movie/popular";
      console.log("API: " + api_key);
      let resp = await fetch(endpoint, {
        method: "GET",
        headers: {
          accept: "application/json",
          Authorization: `Bearer ${api_key}`,
        },
      });
      if (resp.status === 200) {
        let movie_list = await resp.json();
        setMovies(movie_list.results);
      }
    }
    getMovies();
  }, []);

  return (
    <LinearGradient
      colors={['#5e548e','#9f86c0','#ced4da']}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={styles.container}
    >
      <Text style={styles.text}>
        Lista de filmes <Text style={styles.italic}>populares</Text>
      </Text>
      <MovieList movies={movies} />
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  text: {
    fontSize: 20,
    fontWeight: 'bold',
    textShadowColor: 'rgba(255, 255, 255, 0.3)',
    textShadowOffset: { width: 0.8, height: 1},
    textShadowRadius: 2,
    backgroundColor: 'rgba(255,255,255,0.2)',
    borderRadius: 10,
    padding: 10,
    margin: 19
  },
  italic: {
    fontStyle: 'italic',
    fontWeight: 'normal',
  },
});