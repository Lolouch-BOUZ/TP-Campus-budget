import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';
import { useState } from 'react';

type Categorie = 'Cours'|'Transport'|'Vie';
type Depense = {
  id : number ;
  libelle : string ;
  montant : number;
  categorie : Categorie;
  validee : boolean;
};

  const nativeDepenses : Depense[] =[
    {
     id:1,
     libelle:"Cahier",
     montant:35,
     categorie:"Cours",
     validee:true
    },
    {
     id:2,
     libelle:"Transport",
     montant:20,
     categorie:"Transport",
     validee:false
    },
    {
     id:3,
     libelle:"Livre",
     montant:120,
     categorie:"Cours",
     validee:true 
    },
    {
     id:4,
     libelle:"Cafe",
     montant:15,
     categorie:"Vie",
     validee:false
    }
  ];

export default function App() {


  
  const [ depenses , setDepenses ] = useState<Depense[]>(nativeDepenses);

      //debut de la logic metier //
  const total = depenses.reduce((num,depense)=> {
      return  num+depense.montant },0);
  const totalValide = depenses.reduce((num,depense)=> {
      return depense.validee ? num+depense.montant : num;} /// cette condition applique a chaque objet dans array depenses ///
    ,0); 
  const totalEnattent = depenses.reduce((num,depense)=>{
      return !depense.validee ? num+depense.montant : num;
  },0);
  const numDepenses = depenses.length;
  const budgetRestant =  200-total ;
    //la fin de la logic metier// 
  return (
    <View style={styles.container}>
      <Text>CampusBudget</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
