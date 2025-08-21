import { useState } from 'react';
import {  StyleSheet,  Text,  View, TextInput, Pressable } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import * as Yup from 'yup'
import BouncyCheckbox from "react-native-bouncy-checkbox";
import { Formik } from 'formik';

const passwordSchema = Yup.object().shape({
  passwordLength: Yup.number()
  .min(8, 'Should be min of 8 characters')
  .max(16, 'Should be max of 16 characters')
  .required( 'Min length is required')
})

function App() {
  const [password, setPassword] = useState('');
  const [isPassGenerated, setIsPassGenerated] = useState(false);

  const [lowerCase, setLowerCase] = useState(true);
  const [upperCase, setUpperCase] = useState(false);
  const [numbers, setNumbers] = useState(false);
  const [symbols, setSymbols] = useState(false);

  const generatePasswordString = (passwordLength: number) => {
    let characterList = '';
    
    const upperCaseChars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    const lowerCaseChars = 'abcdefghijklmnopqrstuvwxyz';
    const numberChars = '0123456789';
    const symbolChars = '!@#$%^&*()_+'

    if (upperCase){
      characterList += upperCaseChars
    }
    if (lowerCase){
      characterList += lowerCaseChars
    }
    if (numbers){
      characterList += numberChars
    }
    if (symbols){
      characterList += symbolChars
    }

    const passwordResult = createPassword(characterList, passwordLength);

    setPassword(passwordResult);
    setIsPassGenerated(true);

  }

  const createPassword = (characters: string, passwordLength: number) => {
    let result = ''
    for(let i = 0; i < passwordLength; i++){
      const characterIndex = Math.floor(Math.random() * characters.length);
      result += characters.charAt(characterIndex)
    }
    return result
  }

  const resetPassword = () => {
    setPassword('');
    setIsPassGenerated(false);
    setUpperCase(false);
    setLowerCase(true);
    setNumbers(false);
    setSymbols(false);
  }

  return (
    <SafeAreaProvider >
      <View style={styles.container}>
        <Text style={styles.text}>Password Generator</Text>
        <Formik
          initialValues={{ passwordLength: '' }}
          validationSchema={passwordSchema}
          onSubmit={values => {
            console.log(values);
            generatePasswordString(+values.passwordLength)
          }}
        >
          {({
            values,
            errors,
            touched,
            isValid,
            handleChange,
            handleSubmit,
            handleReset
          }) => (
            <>
            <View>
              <View style={styles.headContainer}>
                <View style={styles.headWrapper}>
                  <Text style={styles.title}>Password Length</Text>
                  {touched.passwordLength && errors.passwordLength && (
                    <Text style={styles.errorText}>{errors.passwordLength}</Text>
                  )}
                </View>
                <TextInput
                  style={styles.inputBox}
                  value={values.passwordLength}
                  onChangeText={handleChange('passwordLength')}
                  placeholder='Eg:9'
                  placeholderTextColor='#747373ff'
                  keyboardType='numeric'
                />
              </View>
              <View style={styles.mainContainer}>
                <View style={styles.subContainer}>
                  <Text style={styles.title}>Include Lowercase</Text>
                  <BouncyCheckbox
                    isChecked={lowerCase}
                    onPress={()=> setLowerCase(!lowerCase)}
                    fillColor='#29AB87'
                  />
                </View>
                <View style={styles.subContainer}>
                  <Text style={styles.title}>Include UpperCase</Text>
                  <BouncyCheckbox
                    isChecked={upperCase}
                    onPress={()=> setUpperCase(!upperCase)}
                    fillColor='#2d66b4ff'
                  />
                </View>
                <View style={styles.subContainer}>
                  <Text style={styles.title}>Include Numbers</Text>
                  <BouncyCheckbox
                    isChecked={numbers}
                    onPress={()=> setNumbers(!numbers)}
                    fillColor='#9529abff'
                  />
                </View>
                <View style={styles.subContainer}>
                  <Text style={styles.title}>Include Special Characters</Text>
                  <BouncyCheckbox
                    isChecked={symbols}
                    onPress={()=> setSymbols(!symbols)}
                    fillColor='#ab2947ff'
                  />
                </View>
              </View>
              <View style={styles.buttonContainer}>
                <Pressable style={styles.button} disabled={!isValid} onPress={handleSubmit}>
                  <Text style={styles.buttonText}>Generate Password</Text>
                </Pressable>
                <Pressable style={styles.button} onPress={()=>{
                  handleReset();
                  resetPassword();
                }}>
                  <Text style={styles.buttonText}>Reset</Text>
                </Pressable>
              </View>
            </View>
            </>
          )}
        </Formik>
        {isPassGenerated ? (
          <View style={styles.card}>
            <Text style={styles.footerTitle}>RESULT</Text>
            <Text selectable={true} style={styles.password}>{password}</Text>
            <Text style={styles.footer}>Long press to copy</Text>
          </View>
        ) : null}
      </View>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    padding: 20
  },
  text:{
    fontSize: 32,
    alignSelf:'center',
    marginBottom: 20
  },
  headContainer:{
    flexDirection: 'row',
    justifyContent: 'space-between',

  },
  headWrapper:{},
  title:{
    fontSize: 16,
    
  },
  errorText:{
    color: '#bd3333ff',
    fontSize: 10,
    fontWeight: '600',
    marginRight: 10
  },
  inputBox:{
    borderWidth: 1,
    marginRight: 10,
    borderRadius: 10,
    width: 60,
    
  },
  mainContainer:{
    marginTop: 15,
    marginBottom: 10
  },
  subContainer:{
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginVertical: 15
  },
  buttonContainer:{
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 10
  },
  button:{
    width: '48%',
    backgroundColor: '#186cccff',
    borderRadius: 10,
    height: 50,
    justifyContent: 'center',
    alignItems: 'center'
  },
  buttonText:{
    color: '#fff'
  },
  card:{
    backgroundColor: '#e6e0e0ff',
    padding: 10,
    margin: 10,
    marginTop: 25,
    borderRadius: 10,
    alignItems: 'center'
  },
  footerTitle:{
    marginVertical: 20,
    fontSize: 20,
    color: '#0e0e0eff'
  },
  password:{
    fontSize: 17,
    color: '#333'
  },
  footer:{
    marginBottom: 10,
    fontSize: 10,
    fontWeight: '600',
    color: '#6f6d6dff',
    marginTop: 5
  }
});

export default App;
