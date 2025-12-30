import {
  StyleSheet,
  Text,
  View,
  FlatList,
  Image,
  Dimensions,
} from "react-native";
import React, { useState, useEffect, useRef } from "react";

const Carousel = () => {
  const images = [
    require("../assets/slides/slide-2.webp"),
    require("../assets/slides/slide-4.png"),
    require("../assets/slides/slide-5.jpg"),
    require("../assets/slides/slide-1.webp"),
    require("../assets/slides/slide-6.png"),
  ];
  const [active, setActive] = useState(0);

  const width = Dimensions.get("window").width;
  const renderItem = ({ item }) => {
    return (
      <View>
        <Image source={item} style={styles.image(width)} />
      </View>
    );
  };

  const useList = useRef();
  useEffect(() => {
    let interval = setInterval(() => {
      if (active == images.length - 1) {
        useList?.current.scrollToIndex({
          index: 0,
          animation: true,
        });
      } else {
        useList?.current.scrollToIndex({
          index: active + 1,
          animation: true,
        });
      }
    }, 1000);
    return () => clearInterval(interval);
  });

  const renderdot = () => {
    return images.map((_, index) => {
      if (active == index) {
        return (
          <View
            key={index}
            style={{
              width: 10,
              height: 10,
              backgroundColor: "white",
              borderRadius: 10,
            }}
          />
        );
      } else {
        return (
          <View
            key={index}
            style={{
              width: 10,
              height: 10,
              backgroundColor: "gray",
              borderRadius: 10,
            }}
          />
        );
      }
    });
  };

  const onScroll = (event) => {
    ///get the index postion
    const scrollX = event.nativeEvent.contentOffset.x;
    const index = scrollX / width;

    setActive(index);
  };
  const getItemLayout = (_, index) => ({
    length: width,
    offset: width * index,
    index: index,
  });

  return (
    <View style={{ marginTop: 20 }}>
      <FlatList
        horizontal
        ref={useList}
        onScroll={onScroll}
        data={images}
        keyExtractor={(item) => item}
        showsHorizontalScrollIndicator={false}
        pagingEnabled
        getItemLayout={getItemLayout}
        renderItem={renderItem}
      />
      <View style={styles.dot}>{renderdot()}</View>
    </View>
  );
};

export default Carousel;

const styles = StyleSheet.create({
  image: (width) => ({
    width,
    height: 250,
    objectFit: "cover",
  }),
  dot: {
    flexDirection: "row",
    alignItems: "center",
    gap: 7,
    justifyContent: "center",
    marginTop: -20,
  },
});
