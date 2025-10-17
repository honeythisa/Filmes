// npx expo install @react-native-async-storage/async-storage
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Image } from 'expo-image';
import { useLocalSearchParams } from 'expo-router';
import { useEffect, useState } from 'react';
import { Dimensions, StyleSheet, Text, View } from "react-native";
import Favorite from '../components/Favorite';

const screenWidth = Dimensions.get("window").width

export default function MovieScreen() {
    const [favorites, setFavorites] = useState([])

    // Pegar os parâmetros enviados por outra tela
    const params = useLocalSearchParams()
    const movie = JSON.parse(params.movie)

    useEffect(() => {
        async function verificaFavoritos() {
            console.log("FILMES FAVORITADOS:")
            let favs = await getData("favorites")
            setFavorites(favs)
        }
        verificaFavoritos()
    }, [])

    async function onFavorite(movieFavorited) {
        let movieId = movieFavorited.id

        // Pegar os favoritos existentes
        let favs = await getData("favorites")
        let newFavs = []
        let exists = false
        for (let fav of favs) {
            if ( fav == movieId ) { // Se existir
                exists = true
            } else { // Se não existir
                newFavs.push(fav)
            }
        }

        if ( exists == false ) {
            newFavs.push(movieId)
        }

        await storeData("favorites", newFavs)
        setFavorites(newFavs)
    }

    async function storeData(key, value) {
        try {
            if ( typeof value != "string") {
                value = JSON.stringify(value)
            }
            await AsyncStorage.setItem(key, value)
            console.log(`Salvou ${key} com o valor ${value}`)
        } catch (err) {
            console.log("Erro: " + err)
        }
    }

    async function getData(key) {
        try {
            let value = await AsyncStorage.getItem(key)
            if ( value != null ) {
                return JSON.parse(value)
            }
            return []
        } catch (err) {
            console.log("Erro: " + err)
        }
    }


    return (
        <View styles={styles.container}>
            <Image
                source={{ uri: 'https://image.tmdb.org/t/p/w500' + movie.poster_path }}
                style={styles.poster}
            />
            <Text style={styles.title}>
                {movie.title}
            </Text>
            <Favorite 
                movie={movie} 
                isFavorite={favorites.includes(movie.id)} 
                onPressFavorite={onFavorite}
            />
            <Text style={styles.title}>
                [{favorites.join(", ")}]
            </Text>
        </View>
    )
}

/*
Nome, Poster, Nota, Sinopse, Data de lançamento
*/

const posterWidth = (screenWidth * 0.6)

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center'
    },
    text: {
        fontSize: 100
    },
    poster: {
        width: posterWidth,
        height: posterWidth * 1.5,
        alignSelf: "center"
    },
    title: {
        fontSize: 26,
        fontWeight: 700,
        alignSelf: "center",
        marginTop: 16
    },
})