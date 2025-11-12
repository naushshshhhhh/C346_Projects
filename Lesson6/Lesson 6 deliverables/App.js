import React, {useState} from 'react';
import {ScrollView, View, Text, TouchableOpacity, Alert} from 'react-native';
import {Picker} from '@react-native-picker/picker';
import QuizQuestion from './QuizQuestion';

const QuizApp = () => {
    // State variables for each question's answer
    const [answer1, setAnswer1] = useState('');
    const [answer2, setAnswer2] = useState('');
    const [answer3, setAnswer3] = useState('');
    const [answer4, setAnswer4] = useState('');
    const [answer5, setAnswer5] = useState('');

    // Correct answers
    const correctAnswers = {
        question1: 'Kiwi',
        question2: 'Strawberry',
        question3: 'Avocado',
        question4: 'Peach',
        question5: 'Orange'
    };

    const checkAnswers = () => {
        let score = 0;

        if (answer1 === correctAnswers.question1) score++;
        if (answer2 === correctAnswers.question2) score++;
        if (answer3 === correctAnswers.question3) score++;
        if (answer4 === correctAnswers.question4) score++;
        if (answer5 === correctAnswers.question5) score++;

        let message = `You got ${score} out of 5 correct!`;

        if (score === 5) {
            message += '\n\nPerfect score!';
        } else if (score === 4) {
            message += '\n\nKeep Trying!';
        } else if (score === 3) {
            message += '\n\nYou can do it!';
        } else if (score === 2) {
            message += '\n\nGreat job!';
        } else if (score === 1) {
            message += '\n\nKeep practicing!';
        } else {
            message += '\n\nTry again!';
        }

        Alert.alert('Quiz Results', message);
    };

    return (
        <ScrollView style={{marginTop: 40, marginBottom: 50, padding: 10}}>
            <Text style={{fontWeight: 'bold', fontSize: 30, color: 'grey', marginBottom: 20}}>
                Fruit Quiz
            </Text>

            <QuizQuestion
                question='Question 1: What fruit is this?'
                poster={require('./img/Kiwi.jpg')}
            />

            <View>
                <Picker
                    selectedValue={answer1}
                    onValueChange={(value) => setAnswer1(value)}
                    style={{height: 50}}
                >
                    <Picker.Item label='Select an answer' value='' />
                    <Picker.Item label='Kiwi' value='Kiwi' />
                    <Picker.Item label='Orange' value='Orange' />
                    <Picker.Item label='Peach' value='Peach' />
                </Picker>
            </View>

            <QuizQuestion
                question='Question 2: What fruit is this?'
                poster={require('./img/Strawberry.jpg')}
            />

            <View>
                <Picker
                    selectedValue={answer2}
                    onValueChange={(value) => setAnswer2(value)}
                    style={{height: 50}}
                >
                    <Picker.Item label='Select an answer' value='' />
                    <Picker.Item label='Strawberry' value='Strawberry' />
                    <Picker.Item label='Blueberry' value='Blueberry' />
                    <Picker.Item label='Avocado' value='Avocado' />
                </Picker>
            </View>

            <QuizQuestion
                question='Question 3: What fruit is this?'
                poster={require('./img/Avocado.jpg')}
            />

            <View>
                <Picker
                    selectedValue={answer3}
                    onValueChange={(value) => setAnswer3(value)}
                    style={{height: 50}}
                >
                    <Picker.Item label='Select an answer' value='' />
                    <Picker.Item label='Avocado' value='Avocado' />
                    <Picker.Item label='Kiwi' value='Kiwi' />
                    <Picker.Item label='Orange' value='Orange' />
                </Picker>
            </View>

            <QuizQuestion
                question='Question 4: What fruit is this?'
                poster={require('./img/Peach.jpg')}
            />

            <View>
                <Picker
                    selectedValue={answer4}
                    onValueChange={(value) => setAnswer4(value)}
                    style={{height: 50}}
                >
                    <Picker.Item label='Select an answer' value='' />
                    <Picker.Item label='Blueberry' value='Blueberry' />
                    <Picker.Item label='Peach' value='Peach' />
                    <Picker.Item label='Orange' value='Orange' />
                </Picker>
            </View>

            <QuizQuestion
                question='Question 5: What fruit is this?'
                poster={require('./img/Orange.jpg')}
            />

            <View>
                <Picker
                    selectedValue={answer5}
                    onValueChange={(value) => setAnswer5(value)}
                    style={{height: 50}}
                >
                    <Picker.Item label='Select an answer' value='' />
                    <Picker.Item label='Strawberry' value='Strawberry' />
                    <Picker.Item label='Orange' value='Orange' />
                    <Picker.Item label='Avocado' value='Avocado' />
                </Picker>
            </View>

            <TouchableOpacity
                style={{
                    margin: 5, backgroundColor: 'deepskyblue', height: 50, borderRadius: 5,
                    justifyContent: 'center', alignItems: 'center'
                }}
                onPress={checkAnswers}
            >
                <Text style={{fontSize: 20, fontWeight: 'bold'}}>SUBMIT ANSWERS</Text>
            </TouchableOpacity>
        </ScrollView>
    );
};

export default QuizApp;