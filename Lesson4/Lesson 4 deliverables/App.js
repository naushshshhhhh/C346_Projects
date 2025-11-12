import React from 'react';
import {ScrollView, Text} from 'react-native';
import Boat from './Boat';

const AllBoats = () => {
    return (
        <ScrollView style={{marginTop: 40}}>
            <Text style={{fontWeight: 'bold' , fontSize: 30, color: 'grey'}}>
                GetABoat - For Sale
            </Text>
            <Text></Text>
            <Boat title = 'SEA RAY 500 SUNDANCER'
                  description = 'Contoured lines and dramatic styling reveal a refined and powerful presence that will take your breath away.'
                  icon_name = 'sailboat'
                  icon_color = 'grey'
                  poster = {require('./img/sea_ray.jpg')}
            />
            <Text></Text>
            <Boat title = 'FOUR WINNS HORIZON 180'
                  description = 'A sporty look and refined details truly set the Horizon 180 above all others.'
                  icon_name = 'sailboat'
                  icon_color = 'grey'
                  poster = {require('./img/four_winns.jpg')}
            />
            <Text></Text>
            <Boat title = 'FLIPPER 640 ST'
                  description = 'A modern take on the classic traditional hardtop and perfect for a family activities.'
                  icon_name = 'sailboat'
                  icon_color = 'grey'
                  poster = {require('./img/flipper.jpg')}
            />
            <Text></Text>
            <Boat title = 'PRINCESS F65 FLYBRIDGE'
                  description = 'Contemporary flybridge is the perfect outdoor enteratining area, equipped with saloon with large U-shaped sofa plus companion seating opposite the helmsman area.'
                  icon_name = 'sailboat'
                  icon_color = 'grey'
                  poster = {require('./img/princess.jpg')}
            />
            <Text></Text>
            <Boat title = 'FAIRLINE PHANTOM 65'
                  description = 'Enjoy sundowners on the sociable flybridge, relax on the foredeck sunpads or catch the morning sun on the submersible bathing platform.'
                  icon_name = 'sailboat'
                  icon_color = 'grey'
                  poster = {require('./img/fairline.jpg')}
            />
            <Text></Text>
            <Boat title = 'BAYLINER CIERA 8'
                  description = 'Delivers big water design, livability and luxurious fit and finishes that create an extremely comfortable environment for both entertaining and relaxing.'
                  icon_name = 'sailboat'
                  icon_color = 'grey'
                  poster = {require('./img/bayliner.jpg')}
            />
        </ScrollView>
    );
};

export default AllBoats;
