import { Image } from "expo-image";
import { router } from 'expo-router';
import { Dimensions, Pressable, StyleSheet, Text, View } from "react-native";

const screenWidth = Dimensions.get("window").width;
const screenHeight = Dimensions.get("window").height;

const posterWidth = (screenWidth-(16*4))/2

// cor da avaliação do filme com base na nota
function getColorByRating(rating) {
    if (rating >= 0 && rating <= 1) {
        return "#ff0000"; // vermelho
    } else if (rating > 1 && rating <= 3) {
        return "#ffdd00"; // amarelo
    } else if (rating > 3 && rating <= 5) {
        return "#ff8737ff"; // verde
    } else {
        return "#00cc66"; // padrão
    }
}

export default function MovieItem({ movie, isLeft }) {
    const cor = getColorByRating(movie.vote_average);

    function gotoMovie() {
        router.push({
            pathname: '/movie_screen',
            params: { movie: JSON.stringify(movie) }
        });
    }

    return (
        <Pressable 
            onPress={gotoMovie}
            style={[styles.container, {
                marginLeft: isLeft ? 16 : 8,
                marginRight: isLeft ? 8 : 16
            }]}
        >
            <Image
                source={{ uri: 'https://image.tmdb.org/t/p/w500' + movie.poster_path }}
                style={styles.poster}
            />
            <Text style={styles.title}>
                {movie.title}
            </Text>
            <View style={[styles.average, { backgroundColor: cor }]}>
                <Text style={styles.averageText}>
                    {movie.vote_average.toFixed(1)}
                </Text>
            </View>
        </Pressable>
    );
}



const styles = StyleSheet.create({
    container: {
        width: posterWidth,
        marginVertical: 16,
        alignItems: 'center',
    },
    poster: {
        width: posterWidth,
        height: posterWidth * 1.5
    },
    title: {
        fontSize: 20,
        fontWeight: '700'
    },
    average: {
        width: 50,
        height: 50,
        borderRadius: 25,
        justifyContent: "center",
        alignItems: "center",
        borderColor: "#fff",
        borderWidth: 3,
        position: "absolute",
        top: posterWidth * 1.5 - 58,
        right: 8
    },
    averageText: {
        color: "#fff",
        fontWeight: '800',
        fontSize: 16
    }
});