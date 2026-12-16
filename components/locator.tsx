import { useState } from 'react';
import { TextInput, View, Button } from 'react-native';
import styles from '../styles';

// todo-listan tehtävän pohjalta, ei käytössä

export default function Locator ({ onLocate } : {
    onLocate: (input: string) => void,
}) {
    const [input, setInput] = useState('');
    
    function handleLocate() {
        onLocate(input);
        setInput('');
    }

    return (
        <View style={styles.row}>
            <TextInput
                style={styles.input}
                value={input}
                onChangeText={setInput}
                placeholder = 'Search location'
            />
            <Button
                title = 'Search'
                onPress = {handleLocate}
            />
        </View>
    )
}