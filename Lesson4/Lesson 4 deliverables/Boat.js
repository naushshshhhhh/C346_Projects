import React from 'react';
import {View, Text, Image} from 'react-native';
import FontAwesome6 from '@expo/vector-icons/FontAwesome6';

const Boat = ({title, description, icon_name, icon_color, poster}) => {
    return (
        <View>
            <View style={{flexDirection: 'row', alignItems: 'center', gap: 10}}>
                <FontAwesome6 name={icon_name} size={40} color={icon_color} />
                <Text style={{fontSize: 24, fontWeight: 'bold', textTransform: 'uppercase', color: 'grey'}}>
                    {title}
                </Text>
            </View>
            <Text>
                {description}
            </Text>
            <Image source={poster}
                   style={{width: 450, height: 300}} />
        </View>
    );
};

export default Boat;