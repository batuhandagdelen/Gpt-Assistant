import { View, Text, Image } from 'react-native';
import React from 'react';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import { features } from '../constants';

const Features = () => {
  return (
    <View style={{ height: hp(60) }} className="space-y-4">
      <Text
        style={{ fontSize: wp(6.5) }}
        className="font-semibold text-gray-700 mb-2"
      >
        Özellikler
      </Text>

      <View style={{ gap: hp(2) }}>
        {features.map((feature, index) => (
          <View
            key={index}
            style={{ gap: hp(1) }}
            className={`${feature.color} p-4 rounded-xl`}
          >
            <View className="flex-row items-center gap-2">
              <Image
                source={feature.image}
                style={{ height: hp(4), width: hp(4) }}
              />
              <Text
                style={{ fontSize: wp(4.8) }}
                className="font-semibold text-gray-700"
              >
                {feature.title}
              </Text>
            </View>
            <Text
              style={{ fontSize: wp(3.8) }}
              className="text-gray-700 font-medium"
            >
              {feature.description}
            </Text>
          </View>
        ))}
      </View>
    </View>
  );
};

export default Features;
