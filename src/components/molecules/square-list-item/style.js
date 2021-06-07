import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
  squareContainer: {
    // height: 100,
    // width: 100,
     flexDirection: "column",
     borderRadius: 5,
     backgroundColor: 'transparent',
     overflow: 'hidden',
     alignSelf: "center",
     elevation: 5,
     width: '69%',
     justifyContent: 'center',
     alignItems: 'center',
     marginTop: 5,
     marginBottom: 5,
  },
  imageContainer: {
    // height: 100,
    // width: 100,
     flexDirection: "column",
     overflow: 'hidden',
     alignSelf: "center",
     width: '100%',
     justifyContent: 'center',
     alignItems: 'center',
     aspectRatio: 1,
     backgroundColor: '#f3f3f3',
     marginBottom: 5    
   },
   textContainer: {
    // height: 100,
    // width: 100,
     flexDirection: "column",
     width: '100%',
     height: 40,
     backgroundColor: '#ffffff',
     position: 'absolute',
     bottom: 0,
     paddingHorizontal: 10,
     paddingVertical: 5, 
   },
  container: {
      // height: 100,
      // width: 100,
      flexDirection: "column",
      borderRadius: 5,
      backgroundColor: 'transparent',
      overflow: 'hidden',
      alignSelf: "center"
  },
  image: {
      flex: 1,
      resizeMode: "cover",
      justifyContent: "center"
  }
});

export default styles;