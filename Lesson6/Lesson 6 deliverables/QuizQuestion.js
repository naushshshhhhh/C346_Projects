import React from 'react';
import {View, Text, Image} from 'react-native';

//Define own Question component with appropriate parameters and display
const QuizQuestion = ({question, poster}) => {
    return (
        <View>
            <View style={{marginTop: 10, marginBottom: 10}}>
                <Text>
                    {question}
                </Text>
                <Image source={poster}
                       style={{width: 350, height: 350}} />
            </View>
        </View>
    );
};

export default QuizQuestion;