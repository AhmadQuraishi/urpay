//@flow
import React, {useRef, useEffect, useState} from 'react';
import {View, StyleSheet} from 'react-native';
import Video from 'react-native-video';

type PreloadedVideo = {
  url: string,
  isLoaded: boolean,
};

// Store preloaded video URLs
const preloadedVideos: Map<string, boolean> = new Map();

/**
 * Check if a video URL has been preloaded
 */
export const isVideoPreloaded = (url: string): boolean => {
  return preloadedVideos.get(url) === true;
};

/**
 * Mark a video URL as preloaded
 */
export const markVideoPreloaded = (url: string): void => {
  preloadedVideos.set(url, true);
};

/**
 * Get video URL from ad details
 */
export const getVideoUrlFromAd = (adDetails: any): ?string => {
  if (adDetails?.cta_content_type?.toLowerCase() !== 'video') {
    return null;
  }
  return adDetails?.cta;
};

type VideoPreloaderProps = {
  urls: string[],
};

/**
 * Hidden component that preloads video content
 * Renders invisible Video components that buffer content
 */
export const VideoPreloader = (props: VideoPreloaderProps) => {
  const {urls} = props;
  const [loadedUrls, setLoadedUrls] = useState<Set<string>>(new Set());

  const handleLoad = (url: string) => {
    markVideoPreloaded(url);
    setLoadedUrls((prev) => new Set([...prev, url]));
  };

  // Filter out already loaded URLs
  const urlsToPreload = urls.filter(
    (url) => url && !preloadedVideos.has(url) && !loadedUrls.has(url)
  );

  if (urlsToPreload.length === 0) {
    return null;
  }

  return (
    <View style={styles.hiddenContainer}>
      {urlsToPreload.map((url) => (
        <Video
          key={url}
          source={{uri: url}}
          paused={true}
          muted={true}
          style={styles.hiddenVideo}
          onLoad={() => handleLoad(url)}
        />
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  hiddenContainer: {
    position: 'absolute',
    width: 0,
    height: 0,
    opacity: 0,
    overflow: 'hidden',
  },
  hiddenVideo: {
    width: 1,
    height: 1,
  },
});

export default VideoPreloader;
